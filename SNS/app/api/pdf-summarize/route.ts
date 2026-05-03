import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import path from 'path';

export const maxDuration = 120;

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function cleanKorean(text: string): string {
  return text
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const SUMMARY_PROMPT = `Summarize this research document for a personal trainer who wants to share insights with clients.
Focus on key findings, practical implications, important statistics, and actionable advice.

Format your response exactly as follows:

Title: [Paper/research title]

Key Message: [One sentence that captures the main finding]

Finding 1: [First key finding with specific detail]

Finding 2: [Second key finding with specific detail]

Finding 3: [Third key finding with specific detail]

Key Statistic: [Most important number or data point]

Surprising Fact: [An unexpected or counterintuitive finding]

Trainer Tip 1: [Concrete, actionable advice for clients]

Trainer Tip 2: [Concrete, actionable advice for clients]

Trainer Tip 3: [Concrete, actionable advice for clients]

Conclusion: [Take-home message for clients]`;

async function pdfToImages(buffer: Buffer, maxPages = 8): Promise<string[]> {
  const { createCanvas } = await import('@napi-rs/canvas');
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs' as any);

  // 한국어 PDF에 필요한 CJK cMap 경로 지정 (ByteString 오류 해결)
  const cMapUrl = path.join(process.cwd(), 'node_modules/pdfjs-dist/cmaps/') + '/';
  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
    cMapUrl,
    cMapPacked: true,
    useSystemFonts: true,
  }).promise;
  const numPages = Math.min(pdf.numPages, maxPages);
  const images: string[] = [];

  for (let i = 1; i <= numPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas = createCanvas(viewport.width, viewport.height);
    const ctx = canvas.getContext('2d');

    await page.render({
      canvasContext: ctx as any,
      viewport,
    }).promise;

    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
    images.push(dataUrl.split(',')[1]);
  }

  return images;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: '파일이 없습니다.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // PDF 페이지를 이미지로 변환 후 gpt-4o 비전으로 OCR + 요약
    const images = await pdfToImages(buffer, 8);

    if (images.length === 0) {
      return NextResponse.json({ error: 'PDF 페이지를 읽을 수 없습니다.' }, { status: 422 });
    }

    // Step 1: gpt-4o 비전으로 영어 요약 (이미지 직접 분석)
    const content: any[] = [
      { type: 'text', text: SUMMARY_PROMPT },
      ...images.map((img) => ({
        type: 'image_url',
        image_url: { url: `data:image/jpeg;base64,${img}`, detail: 'low' },
      })),
    ];

    const englishRes = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert academic summarizer for fitness professionals. Summarize research papers clearly and accurately in English.',
        },
        { role: 'user', content },
      ],
      max_tokens: 2000,
    });

    const englishSummary = englishRes.choices[0].message.content ?? '';

    // Step 2: 한국어 번역
    const koreanRes = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '당신은 전문 한국어 번역가입니다. 영어 텍스트를 자연스럽고 유창한 한국어로 번역하는 것만이 당신의 역할입니다. 내용을 추가하거나 삭제하거나 다시 표현하지 마세요 — 충실하게 번역하세요.',
        },
        {
          role: 'user',
          content: `다음 텍스트를 한국어로 정확히 번역해주세요. 동일한 구조와 줄 바꿈을 유지하세요.\n\n${englishSummary}`,
        },
      ],
    });

    const koreanRaw = koreanRes.choices[0].message.content ?? '';
    const koreanSummary = cleanKorean(koreanRaw);

    return NextResponse.json({ englishSummary, koreanRaw, koreanSummary });
  } catch (e) {
    const msg = e instanceof Error ? e.message : '알 수 없는 오류';
    console.error('[pdf-summarize] ERROR:', msg);
    console.error('[pdf-summarize] STACK:', e instanceof Error ? e.stack : e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
