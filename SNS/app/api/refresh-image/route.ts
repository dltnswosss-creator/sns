import { NextRequest, NextResponse } from 'next/server';
import { fetchUnsplashImage } from '@/lib/unsplash';

export async function GET(req: NextRequest) {
  const keyword = req.nextUrl.searchParams.get('keyword') ?? '';
  if (!keyword.trim()) {
    return NextResponse.json({ error: '키워드가 없습니다.' }, { status: 400 });
  }
  const imageUrl = await fetchUnsplashImage(keyword);
  if (!imageUrl) {
    return NextResponse.json({ error: '이미지를 찾을 수 없습니다.' }, { status: 404 });
  }
  return NextResponse.json({ imageUrl });
}
