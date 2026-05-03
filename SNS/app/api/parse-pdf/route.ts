import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: '파일이 없습니다.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // pdf-parse는 동적 import로 불러와야 Next.js와 호환됨
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const pdfParse = require('pdf-parse') as (buffer: Buffer) => Promise<{ text: string }>;
    const data = await pdfParse(buffer);

    const text = data.text?.trim();
    if (!text) {
      return NextResponse.json({ error: '텍스트를 추출할 수 없는 PDF입니다. 스캔된 이미지 PDF는 지원되지 않습니다.' }, { status: 422 });
    }

    return NextResponse.json({ text: text.slice(0, 12000) });
  } catch (e) {
    console.error('[parse-pdf]', e);
    return NextResponse.json({ error: 'PDF 파싱 실패 — 파일이 손상됐거나 지원하지 않는 형식입니다.' }, { status: 500 });
  }
}
