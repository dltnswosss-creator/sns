'use client';

import React from 'react';
import { Slide, Theme } from '@/lib/types';

interface Props {
  slide: Slide;
  theme: Theme;
  pageNum: number;
  accountName?: string;
}

const T = {
  'dark-tech': {
    bg: '#0A0A0A',
    coverBg: 'linear-gradient(145deg, #13003e 0%, #0A0A0A 65%)',
    ctaBg: 'linear-gradient(135deg, #7B2FFF 0%, #00b4d8 100%)',
    surpriseBg: 'rgba(123,47,255,0.92)',
    primary: '#00FFD4',
    secondary: '#7B2FFF',
    text: '#FFFFFF',
    soft: 'rgba(255,255,255,0.68)',
    muted: 'rgba(255,255,255,0.35)',
    badge: 'rgba(0,255,212,0.14)',
    line: 'rgba(0,255,212,0.3)',
    bigNum: 'rgba(0,255,212,0.06)',
    cardItem: 'rgba(255,255,255,0.06)',
    borderItem: '#00FFD4',
    numText: '#000000',
  },
  'warm-minimal': {
    bg: '#FFF8EF',
    coverBg: 'linear-gradient(145deg, #2D6A4F 0%, #1B4332 100%)',
    ctaBg: 'linear-gradient(135deg, #52B788 0%, #2D6A4F 100%)',
    surpriseBg: '#FF6B6B',
    primary: '#2D6A4F',
    secondary: '#FF6B6B',
    text: '#1A1A1A',
    soft: 'rgba(26,26,26,0.68)',
    muted: 'rgba(26,26,26,0.38)',
    badge: 'rgba(45,106,79,0.1)',
    line: 'rgba(45,106,79,0.28)',
    bigNum: 'rgba(45,106,79,0.06)',
    cardItem: 'rgba(45,106,79,0.07)',
    borderItem: '#2D6A4F',
    numText: '#FFFFFF',
  },
  'mz-bold': {
    bg: '#FFFFFF',
    coverBg: 'linear-gradient(145deg, #1A1A2E 0%, #0F1020 100%)',
    ctaBg: 'linear-gradient(135deg, #1A1A2E 0%, #0F3460 100%)',
    surpriseBg: '#1A1A2E',
    primary: '#FFD700',
    secondary: '#1A1A2E',
    text: '#1A1A2E',
    soft: 'rgba(26,26,46,0.68)',
    muted: 'rgba(26,26,46,0.38)',
    badge: 'rgba(255,215,0,0.16)',
    line: 'rgba(255,215,0,0.5)',
    bigNum: 'rgba(255,215,0,0.1)',
    cardItem: 'rgba(26,26,46,0.05)',
    borderItem: '#FFD700',
    numText: '#1A1A2E',
  },
} as const;

const FONT = "'Noto Sans KR', 'Malgun Gothic', -apple-system, system-ui, sans-serif";
const W = 360;
const H = 450;
const PAD = 28;
const PRE: React.CSSProperties = { whiteSpace: 'pre-line' };

export default function SlideCard({ slide, theme, pageNum, accountName = '@account' }: Props) {
  const t = T[theme];
  const isCoverOrCTA = slide.type === 'cover' || slide.type === 'cta';

  const textColor = isCoverOrCTA ? '#FFFFFF' : t.text;
  const softColor = isCoverOrCTA ? 'rgba(255,255,255,0.68)' : t.soft;
  const mutedColor = isCoverOrCTA ? 'rgba(255,255,255,0.35)' : t.muted;

  const base: React.CSSProperties = {
    width: W, height: H,
    position: 'relative',
    overflow: 'hidden',
    fontFamily: FONT,
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    background: slide.type === 'cover' ? t.coverBg : slide.type === 'cta' ? t.ctaBg : t.bg,
  };

  const pageLabel = (
    <div style={{
      position: 'absolute', bottom: 18, right: PAD,
      fontSize: 10, color: mutedColor, letterSpacing: '0.08em', fontWeight: 500,
    }}>
      {String(pageNum).padStart(2, '0')} / 10
    </div>
  );

  const accountLabel = (
    <div style={{
      position: 'absolute', bottom: 17, left: PAD,
      fontSize: 10, color: mutedColor,
    }}>
      {accountName}
    </div>
  );

  // ─── COVER ───────────────────────────────────────────────────────────────
  if (slide.type === 'cover') {
    return (
      <div style={base}>
        {/* glow blobs */}
        <div style={{ position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: '50%', background: t.primary, opacity: 0.07, filter: 'blur(50px)' }} />
        <div style={{ position: 'absolute', bottom: -30, left: -30, width: 150, height: 150, borderRadius: '50%', background: t.secondary, opacity: 0.1, filter: 'blur(40px)' }} />

        <div style={{ padding: `${PAD}px ${PAD}px 0`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.14em', color: t.primary, fontWeight: 700, background: t.badge, padding: '4px 10px', borderRadius: 20 }}>
            카드뉴스
          </div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>01 / 10</div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `16px ${PAD}px` }}>
          <div style={{ width: 32, height: 3, background: t.primary, borderRadius: 2, marginBottom: 18 }} />
          <div style={{ fontSize: 29, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.28, letterSpacing: '-0.02em', marginBottom: 14, ...PRE }}>
            {slide.headline}
          </div>
          {slide.subtitle && (
            <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.62)', lineHeight: 1.65, ...PRE }}>
              {slide.subtitle}
            </div>
          )}
        </div>

        <div style={{ padding: `0 ${PAD}px ${PAD}px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{accountName}</div>
          <div style={{ fontSize: 11, color: t.primary, fontWeight: 600 }}>스와이프 →</div>
        </div>
      </div>
    );
  }

  // ─── PROBLEM ─────────────────────────────────────────────────────────────
  if (slide.type === 'problem') {
    return (
      <div style={base}>
        <div style={{ padding: `${PAD}px ${PAD}px 0` }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: t.badge, padding: '5px 12px', borderRadius: 20, fontSize: 10, fontWeight: 700, color: t.primary, letterSpacing: '0.05em', marginBottom: 22 }}>
            ❓ 문제 제기
          </div>
          <div style={{ fontSize: 23, fontWeight: 800, color: textColor, lineHeight: 1.35, letterSpacing: '-0.01em', marginBottom: 16, ...PRE }}>
            {slide.title}
          </div>
          <div style={{ width: '100%', height: 1, background: t.line, marginBottom: 16 }} />
          <div style={{ fontSize: 13.5, color: softColor, lineHeight: 1.75, ...PRE }}>
            {slide.body}
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ padding: `0 ${PAD}px ${PAD + 8}px` }}>
          <div style={{ fontSize: 12, color: t.primary, fontWeight: 600 }}>계속 읽어보세요 →</div>
        </div>
        {pageLabel}{accountLabel}
      </div>
    );
  }

  // ─── FINDING ─────────────────────────────────────────────────────────────
  if (slide.type === 'finding') {
    const findingNum = pageNum - 2;
    const hasImage = !!slide.imageUrl;
    return (
      <div style={base}>
        {/* large ghost number */}
        <div style={{ position: 'absolute', top: -8, right: -4, fontSize: 155, fontWeight: 900, color: t.bigNum, lineHeight: 1, userSelect: 'none', fontFeatureSettings: '"tnum"' }}>
          {String(findingNum).padStart(2, '0')}
        </div>
        <div style={{ padding: `${PAD}px ${PAD}px 0`, position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', background: t.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: t.numText, flexShrink: 0 }}>
              {String(findingNum).padStart(2, '0')}
            </div>
            <div style={{ fontSize: 10, color: t.primary, fontWeight: 700, letterSpacing: '0.06em' }}>핵심 발견</div>
          </div>
          {slide.emoji && <div style={{ fontSize: 30, marginBottom: 10 }}>{slide.emoji}</div>}
          <div style={{ fontSize: hasImage ? 18 : 21, fontWeight: 800, color: textColor, lineHeight: 1.35, letterSpacing: '-0.01em', marginBottom: 10, ...PRE }}>
            {slide.title}
          </div>
          <div style={{ fontSize: 12.5, color: softColor, lineHeight: 1.7, ...PRE }}>
            {slide.body}
          </div>
        </div>
        <div style={{ flex: 1 }} />
        {/* 중하단 이미지 - 전체 너비 */}
        {hasImage ? (
          <div style={{ width: '100%', height: 140, position: 'relative', flexShrink: 0, background: t.bg, marginBottom: 36 }}>
            {/* 상단 페이드 */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 50, background: `linear-gradient(to bottom, ${t.bg} 0%, transparent 100%)`, zIndex: 2 }} />
            <img
              src={slide.imageUrl}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center center', display: 'block' }}
            />
          </div>
        ) : (
          <div style={{ padding: `0 ${PAD}px ${PAD + 8}px` }}>
            <div style={{ width: 36, height: 2.5, background: t.primary, borderRadius: 2 }} />
          </div>
        )}
        {pageLabel}{accountLabel}
      </div>
    );
  }

  // ─── DATA ─────────────────────────────────────────────────────────────────
  if (slide.type === 'data') {
    return (
      <div style={base}>
        {slide.imageUrl && (
          <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${slide.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08 }} />
        )}
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: 200, height: 200, borderRadius: '50%', background: t.primary, opacity: 0.05, filter: 'blur(60px)' }} />
        <div style={{ padding: `${PAD}px ${PAD}px 0` }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: t.badge, padding: '5px 12px', borderRadius: 20, fontSize: 10, fontWeight: 700, color: t.primary, marginBottom: 22 }}>
            📊 핵심 데이터
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `0 ${PAD}px` }}>
          <div style={{ fontSize: 68, fontWeight: 900, color: t.primary, lineHeight: 1, letterSpacing: '-0.03em', marginBottom: 8, ...PRE }}>
            {slide.stat}
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, color: textColor, marginBottom: 16, ...PRE }}>
            {slide.statLabel}
          </div>
          <div style={{ width: '100%', height: 1, background: t.line, marginBottom: 16 }} />
          <div style={{ fontSize: 13, color: softColor, lineHeight: 1.75, ...PRE }}>
            {slide.body}
          </div>
        </div>
        {pageLabel}{accountLabel}
      </div>
    );
  }

  // ─── SURPRISE ─────────────────────────────────────────────────────────────
  if (slide.type === 'surprise') {
    return (
      <div style={base}>
        {slide.imageUrl && (
          <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${slide.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.12 }} />
        )}
        <div style={{ background: t.surpriseBg, padding: `${PAD}px`, flexShrink: 0, position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.12em', marginBottom: 8 }}>
            ⚡ 반전
          </div>
          <div style={{ fontSize: 21, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.3, ...PRE }}>
            {slide.headline || slide.title}
          </div>
        </div>
        <div style={{ padding: `20px ${PAD}px`, flex: 1 }}>
          <div style={{ fontSize: 13.5, color: t.soft, lineHeight: 1.75, ...PRE }}>
            {slide.body}
          </div>
        </div>
        {pageLabel}{accountLabel}
      </div>
    );
  }

  // ─── APPLICATION ──────────────────────────────────────────────────────────
  if (slide.type === 'application') {
    return (
      <div style={base}>
        <div style={{ padding: `${PAD}px ${PAD}px 0` }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: t.primary, letterSpacing: '0.08em', marginBottom: 8 }}>
            ✅ 지금 바로 적용하기
          </div>
          <div style={{ fontSize: 21, fontWeight: 800, color: textColor, lineHeight: 1.35, marginBottom: 22, ...PRE }}>
            {slide.title}
          </div>
          {(slide.items ?? []).map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 14, padding: '13px 14px', background: t.cardItem, borderRadius: 10, borderLeft: `3px solid ${t.borderItem}` }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: t.primary, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: t.numText, marginTop: 1 }}>
                {i + 1}
              </div>
              <div style={{ fontSize: 12.5, color: textColor, lineHeight: 1.6, ...PRE }}>{item}</div>
            </div>
          ))}
        </div>
        {pageLabel}{accountLabel}
      </div>
    );
  }

  // ─── SUMMARY ──────────────────────────────────────────────────────────────
  if (slide.type === 'summary') {
    return (
      <div style={base}>
        <div style={{ padding: PAD, display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: t.badge, padding: '5px 12px', borderRadius: 20, fontSize: 10, fontWeight: 700, color: t.primary, letterSpacing: '0.05em', marginBottom: 26, alignSelf: 'flex-start' }}>
            📌 핵심 정리
          </div>
          <div style={{ fontSize: 25, fontWeight: 900, color: textColor, lineHeight: 1.3, letterSpacing: '-0.02em', marginBottom: 18, ...PRE }}>
            {slide.headline}
          </div>
          <div style={{ width: 36, height: 3, background: t.primary, borderRadius: 2, marginBottom: 18 }} />
          <div style={{ fontSize: 13, color: softColor, lineHeight: 1.78, ...PRE }}>{slide.body}</div>
          <div style={{ flex: 1 }} />
          <div style={{ fontSize: 11.5, color: t.primary, fontWeight: 600, padding: '10px 14px', background: t.badge, borderRadius: 10, textAlign: 'center', marginBottom: 26 }}>
            저장해두면 두고두고 유용해요 🔖
          </div>
        </div>
        {pageLabel}{accountLabel}
      </div>
    );
  }

  // ─── CTA ──────────────────────────────────────────────────────────────────
  if (slide.type === 'cta') {
    return (
      <div style={base}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 240, height: 240, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: PAD, textAlign: 'center', position: 'relative' }}>
          <div style={{ fontSize: 46, marginBottom: 14 }}>🔖</div>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.3, marginBottom: 12, ...PRE }}>
            {slide.title ?? '유익했다면?'}
          </div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, marginBottom: 26, ...PRE }}>
            {slide.body}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ padding: '9px 18px', borderRadius: 24, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.28)', fontSize: 12, fontWeight: 700, color: '#FFFFFF' }}>
              💾 저장하기
            </div>
            <div style={{ padding: '9px 18px', borderRadius: 24, background: '#FFFFFF', fontSize: 12, fontWeight: 700, color: '#1A1A1A' }}>
              팔로우
            </div>
          </div>
          <div style={{ marginTop: 18, fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{accountName}</div>
        </div>
      </div>
    );
  }

  return <div style={base} />;
}
