import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { buildPrompt } from '@/lib/prompts';
import { fetchUnsplashImage } from '@/lib/unsplash';
import type { Slide } from '@/lib/types';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MODEL = 'gpt-4o-mini';

// 메인 주제 키워드 기반으로 슬라이드마다 다른 페이지의 이미지 주입
async function injectImages(slides: Slide[], mainKeyword: string): Promise<Slide[]> {
  const targets = slides.filter((s) => s.imageKeyword);
  let pageNum = 1;

  // 순차적으로 page 번호를 올려 같은 주제의 다른 이미지 가져오기
  const results = await Promise.all(
    targets.map((s) => fetchUnsplashImage(mainKeyword || s.imageKeyword!, pageNum++))
  );

  return slides.map((s) => {
    if (!s.imageKeyword) return s;
    const idx = targets.findIndex((t) => t.id === s.id);
    const url = results[idx];
    return url ? { ...s, imageUrl: url } : s;
  });
}

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text?.trim()) {
      return NextResponse.json({ error: '텍스트를 입력해주세요.' }, { status: 400 });
    }

    const res = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: '당신은 한국 인스타그램 카드뉴스 전문 에디터입니다. 요청한 JSON 형식으로만 응답하세요.',
        },
        { role: 'user', content: buildPrompt(text) },
      ],
      response_format: { type: 'json_object' },
    });

    const raw = res.choices[0].message.content ?? '';
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('JSON 파싱 실패 — 다시 시도해주세요');

    const data = JSON.parse(match[0]);

    // 메인 주제 키워드로 통일된 Unsplash 이미지 주입
    if (Array.isArray(data.slides)) {
      const mainKeyword = data.mainImageKeyword || '';
      data.slides = await injectImages(data.slides, mainKeyword);
    }

    return NextResponse.json(data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : '알 수 없는 오류';
    console.error('[generate]', msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
