import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MODEL = 'gpt-4o-mini';

function cleanKorean(text: string): string {
  return text
    .replace(/[一-鿿㐀-䶿豈-﫿]/g, '')
    .replace(/[぀-ゟ゠-ヿ]/g, '')
    .replace(/[؀-ۿ]/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text?.trim()) {
      return NextResponse.json({ error: '텍스트를 입력해주세요.' }, { status: 400 });
    }

    // Step 1: 영어 요약
    const englishRes = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are an expert academic summarizer for fitness professionals. Summarize research papers clearly and accurately in English.',
        },
        {
          role: 'user',
          content: `Summarize the following research text for a personal trainer who wants to share insights with clients.
Focus on key findings, practical implications, important statistics, and actionable advice.

Text:
${text.slice(0, 6000)}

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

Conclusion: [Take-home message for clients]`,
        },
      ],
    });

    const englishSummary = englishRes.choices[0].message.content ?? '';

    // Step 2: 한국어 번역
    const koreanRes = await client.chat.completions.create({
      model: MODEL,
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
    console.error('[summarize]', msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
