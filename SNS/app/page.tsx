'use client';

import { useState, useRef, useCallback } from 'react';
import { toPng } from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import SlideCard from '@/components/SlideCard';
import { Theme, CardNewsContent } from '@/lib/types';

type Step = 'input' | 'summarizing' | 'summary' | 'loading' | 'preview';

const THEMES: { id: Theme; label: string; desc: string; colors: string[] }[] = [
  { id: 'dark-tech', label: '다크 테크', desc: '신뢰·혁신 (논문·연구·IT)', colors: ['#0A0A0A', '#00FFD4', '#7B2FFF'] },
  { id: 'warm-minimal', label: '웜 미니멀', desc: '따뜻·신뢰 (건강·심리·라이프)', colors: ['#FFF8EF', '#2D6A4F', '#FF6B6B'] },
  { id: 'mz-bold', label: 'MZ 볼드', desc: '세련·에너지 (트렌드·비즈니스)', colors: ['#FFFFFF', '#1A1A2E', '#FFD700'] },
];

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

export default function Home() {
  const [step, setStep] = useState<Step>('input');
  const [inputText, setInputText] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [englishSummary, setEnglishSummary] = useState('');
  const [koreanSummary, setKoreanSummary] = useState('');
  const [theme, setTheme] = useState<Theme>('dark-tech');
  const [accountName, setAccountName] = useState('@account');
  const [cardNews, setCardNews] = useState<CardNewsContent | null>(null);
  const [error, setError] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [refreshingIdx, setRefreshingIdx] = useState<number | null>(null);
  const [editingKeyword, setEditingKeyword] = useState<{ idx: number; value: string } | null>(null);
  const [editingSlide, setEditingSlide] = useState<number | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePDF = useCallback((file: File) => {
    setError('');
    setPdfFile(file);
    setInputText('');
  }, []);

  const handleSummarize = async () => {
    if (!inputText.trim() && !pdfFile) {
      setError('텍스트를 입력하거나 PDF를 업로드하세요.');
      return;
    }
    setError('');
    setStep('summarizing');
    try {
      let data;
      if (pdfFile) {
        // PDF → Claude 직접 전송 (네이티브 PDF 지원)
        const formData = new FormData();
        formData.append('file', pdfFile);
        const res = await fetch('/api/pdf-summarize', {
          method: 'POST',
          body: formData,
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.error ?? '요약 실패');
      } else {
        // 텍스트 → 기존 summarize 라우트
        const res = await fetch('/api/summarize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: inputText }),
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.error ?? '요약 실패');
      }
      console.log('[summarize] ENGLISH:', data.englishSummary);
      console.log('[summarize] KOREAN RAW:', data.koreanRaw);
      console.log('[summarize] KOREAN CLEAN:', data.koreanSummary);
      setEnglishSummary(data.englishSummary);
      setKoreanSummary(data.koreanSummary);
      setStep('summary');
    } catch (e) {
      setError('오류: ' + (e instanceof Error ? e.message : '다시 시도해주세요'));
      setStep('input');
    }
  };

  const handleGenerate = async () => {
    setError('');
    setStep('loading');
    setLoadingMsg('슬라이드를 구성하고 있어요...');
    const msgs = ['핵심 내용을 추출하는 중...', '후킹 문구를 작성하는 중...', '슬라이드 구성을 완성하는 중...'];
    let idx = 0;
    const timer = setInterval(() => { if (idx < msgs.length) setLoadingMsg(msgs[idx++]); }, 2500);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: koreanSummary }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? '생성 실패');
      setCardNews(data);
      setStep('preview');
    } catch (e) {
      setError('오류: ' + (e instanceof Error ? e.message : '다시 시도해주세요'));
      setStep('summary');
    } finally {
      clearInterval(timer);
    }
  };

  const handleDownloadAll = async () => {
    setIsDownloading(true);
    try {
      const zip = new JSZip();
      for (let i = 0; i < slideRefs.current.length; i++) {
        const el = slideRefs.current[i];
        if (!el) continue;
        const png = await toPng(el, { pixelRatio: 3, cacheBust: true });
        zip.file(`slide_${String(i + 1).padStart(2, '0')}.png`, png.split(',')[1], { base64: true });
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      saveAs(blob, `cardnews_${Date.now()}.zip`);
    } catch {
      setError('다운로드 실패 — 다시 시도해주세요.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDownloadOne = async (idx: number) => {
    const el = slideRefs.current[idx];
    if (!el) return;
    const png = await toPng(el, { pixelRatio: 3, cacheBust: true });
    saveAs(png, `slide_${String(idx + 1).padStart(2, '0')}.png`);
  };

  const resetAll = () => {
    setStep('input'); setCardNews(null); setPdfFile(null);
    setInputText(''); setEnglishSummary(''); setKoreanSummary('');
  };

  const updateSlideField = (idx: number, field: string, value: string) => {
    if (!cardNews) return;
    const updated = [...cardNews.slides];
    updated[idx] = { ...updated[idx], [field]: value };
    setCardNews({ ...cardNews, slides: updated });
  };

  const updateSlideItem = (idx: number, itemIdx: number, value: string) => {
    if (!cardNews) return;
    const updated = [...cardNews.slides];
    const items = [...(updated[idx].items ?? [])];
    items[itemIdx] = value;
    updated[idx] = { ...updated[idx], items };
    setCardNews({ ...cardNews, slides: updated });
  };

  const handleRefreshImage = async (idx: number, keyword: string) => {
    if (!cardNews) return;
    setRefreshingIdx(idx);
    setEditingKeyword(null);
    try {
      const res = await fetch(`/api/refresh-image?keyword=${encodeURIComponent(keyword)}`);
      const data = await res.json();
      if (res.ok && data.imageUrl) {
        const updated = [...cardNews.slides];
        updated[idx] = { ...updated[idx], imageUrl: data.imageUrl };
        setCardNews({ ...cardNews, slides: updated });
      }
    } finally {
      setRefreshingIdx(null);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-white/8 bg-gray-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-black tracking-tight">카드뉴스 자동 생성기</h1>
            <p className="text-xs text-white/40 mt-0.5">논문·텍스트 → 인스타그램 카드뉴스 10장</p>
          </div>
          {step === 'summary' && (
            <button onClick={() => setStep('input')}
              className="text-xs text-white/50 hover:text-white/80 transition-colors border border-white/10 px-3 py-1.5 rounded-lg">
              ← 다시 입력
            </button>
          )}
          {step === 'preview' && (
            <button onClick={resetAll}
              className="text-xs text-white/50 hover:text-white/80 transition-colors border border-white/10 px-3 py-1.5 rounded-lg">
              ← 다시 만들기
            </button>
          )}
        </div>
      </header>

      {/* STEP 1: INPUT */}
      {step === 'input' && (
        <div className="max-w-3xl mx-auto px-6 py-12 space-y-8">
          <div className="flex items-center gap-3 text-xs text-white/40">
            <span className="text-white font-bold bg-white/10 px-2.5 py-1 rounded-full">1 입력</span>
            <span className="flex-1 h-px bg-white/8" />
            <span className="px-2.5 py-1">2 요약 확인</span>
            <span className="flex-1 h-px bg-white/8" />
            <span className="px-2.5 py-1">3 생성</span>
            <span className="flex-1 h-px bg-white/8" />
            <span className="px-2.5 py-1">4 다운로드</span>
          </div>

          <section>
            <h2 className="text-sm font-bold text-white/60 mb-3 tracking-wider uppercase">테마 선택</h2>
            <div className="grid grid-cols-3 gap-3">
              {THEMES.map((th) => (
                <button key={th.id} onClick={() => setTheme(th.id)}
                  className={`rounded-xl p-4 border text-left transition-all ${theme === th.id ? 'border-white/50 bg-white/8' : 'border-white/8 hover:border-white/20 bg-white/3'}`}>
                  <div className="flex gap-1.5 mb-3">
                    {th.colors.map((c) => (<div key={c} style={{ background: c, width: 18, height: 18, borderRadius: 4, border: '1px solid rgba(255,255,255,0.12)' }} />))}
                  </div>
                  <div className="font-bold text-sm mb-1">{th.label}</div>
                  <div className="text-xs text-white/40">{th.desc}</div>
                  {theme === th.id && <div className="mt-2 text-xs text-green-400 font-semibold">✓ 선택됨</div>}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold text-white/60 mb-2 tracking-wider uppercase">인스타그램 계정명</h2>
            <input type="text" value={accountName} onChange={(e) => setAccountName(e.target.value)}
              placeholder="@account"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 placeholder-white/25" />
          </section>

          <section>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-white/60 tracking-wider uppercase">내용 입력</h2>
              <div className="flex gap-2">
                <input ref={fileInputRef} type="file" accept=".pdf" className="hidden"
                  onChange={(e) => { const file = e.target.files?.[0]; if (file) handlePDF(file); e.target.value = ''; }} />
                <button onClick={() => fileInputRef.current?.click()}
                  className="text-xs border border-white/15 px-3 py-1.5 rounded-lg hover:bg-white/8 transition-colors flex items-center gap-1.5">
                  📄 PDF 업로드
                </button>
              </div>
            </div>
            {pdfFile ? (
              <div className="w-full bg-white/5 border border-green-500/30 rounded-xl px-4 py-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📄</span>
                  <div>
                    <p className="text-sm font-semibold text-green-400">{pdfFile.name}</p>
                    <p className="text-xs text-white/40 mt-0.5">{formatFileSize(pdfFile.size)} · 텍스트 추출 후 Claude로 요약합니다</p>
                  </div>
                </div>
                <button onClick={() => { setPdfFile(null); setInputText(''); }}
                  className="text-xs text-white/30 hover:text-white/60 border border-white/10 px-2.5 py-1 rounded-lg">제거</button>
              </div>
            ) : (
              <textarea value={inputText} onChange={(e) => setInputText(e.target.value)}
                placeholder={`논문, 뉴스 기사, 연구 결과 등 어떤 텍스트든 붙여넣으세요.\n영어 논문도 자동으로 요약·번역해서 카드뉴스로 만들어드립니다.`}
                rows={12}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 resize-none placeholder-white/20 leading-relaxed" />
            )}
            <div className="flex justify-between mt-1.5">
              <span className="text-xs text-white/30">
                {pdfFile
                  ? '📄 PDF 준비 완료 — 버튼을 눌러 요약을 시작하세요'
                  : inputText.length > 0
                    ? `${inputText.length.toLocaleString()}자 입력됨`
                    : '텍스트를 입력하거나 PDF를 업로드하세요'}
              </span>
              {!pdfFile && inputText.length > 0 && (
                <button onClick={() => setInputText('')} className="text-xs text-white/30 hover:text-white/60">초기화</button>
              )}
            </div>
          </section>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-300">{error}</div>
          )}

          <button onClick={handleSummarize} disabled={!inputText.trim() && !pdfFile}
            className="w-full py-4 rounded-2xl font-black text-base tracking-tight transition-all bg-gradient-to-r from-cyan-400 to-purple-500 text-black hover:opacity-90 active:scale-98 shadow-lg shadow-cyan-500/20 disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-none">
            📋 논문 요약하기
          </button>
          <p className="text-center text-xs text-white/25">영어 요약 → 한국어 번역 → 카드뉴스 생성</p>
        </div>
      )}

      {/* STEP 2: SUMMARIZING */}
      {step === 'summarizing' && (
        <div className="max-w-3xl mx-auto px-6 py-32 flex flex-col items-center gap-8 text-center">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-4 border-white/8" />
            <div className="absolute inset-0 rounded-full border-4 border-t-cyan-400 border-r-purple-500 border-b-transparent border-l-transparent animate-spin" />
          </div>
          <div>
            <p className="text-xl font-bold mb-2">논문 요약 중...</p>
            <p className="text-sm text-white/50">① 영어 요약 생성 → ② 한국어 번역</p>
          </div>
          <p className="text-xs text-white/25">약 20~40초 소요됩니다</p>
        </div>
      )}

      {/* STEP 3: SUMMARY REVIEW */}
      {step === 'summary' && (
        <div className="max-w-5xl mx-auto px-6 py-12 space-y-6">
          <div className="flex items-center gap-3 text-xs text-white/40">
            <span className="px-2.5 py-1">1 입력</span>
            <span className="flex-1 h-px bg-white/8" />
            <span className="text-white font-bold bg-white/10 px-2.5 py-1 rounded-full">2 요약 확인</span>
            <span className="flex-1 h-px bg-white/8" />
            <span className="px-2.5 py-1">3 생성</span>
            <span className="flex-1 h-px bg-white/8" />
            <span className="px-2.5 py-1">4 다운로드</span>
          </div>

          <div>
            <h2 className="text-lg font-black mb-1">📋 요약 검토</h2>
            <p className="text-xs text-white/40">한국어 내용을 확인·수정한 뒤 카드뉴스를 생성하세요</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-white/50 uppercase tracking-wider">① 영어 요약</span>
                <span className="text-xs text-white/25">원문 확인용</span>
              </div>
              <textarea
                value={englishSummary}
                onChange={(e) => setEnglishSummary(e.target.value)}
                rows={22}
                className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-4 text-xs text-white/60 focus:outline-none focus:border-white/20 resize-none leading-relaxed font-mono"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">② 한국어 번역</span>
                <span className="text-xs text-white/25">수정 후 카드뉴스 생성</span>
              </div>
              <textarea
                value={koreanSummary}
                onChange={(e) => setKoreanSummary(e.target.value)}
                rows={22}
                className="w-full bg-white/5 border border-cyan-500/30 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-cyan-500/60 resize-none leading-relaxed"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-300">{error}</div>
          )}

          <button onClick={handleGenerate}
            className="w-full py-4 rounded-2xl font-black text-base tracking-tight transition-all bg-gradient-to-r from-cyan-400 to-purple-500 text-black hover:opacity-90 shadow-lg shadow-cyan-500/20">
            ✨ 카드뉴스 생성하기
          </button>
          <p className="text-center text-xs text-white/25">한국어 요약 내용을 기반으로 10장 카드뉴스를 생성합니다</p>
        </div>
      )}

      {/* STEP 4: LOADING */}
      {step === 'loading' && (
        <div className="max-w-3xl mx-auto px-6 py-32 flex flex-col items-center gap-8 text-center">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-4 border-white/8" />
            <div className="absolute inset-0 rounded-full border-4 border-t-cyan-400 border-r-purple-500 border-b-transparent border-l-transparent animate-spin" />
            <div className="absolute inset-3 rounded-full border-2 border-t-purple-400 border-b-cyan-400 border-l-transparent border-r-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
          </div>
          <div>
            <p className="text-xl font-bold mb-2">카드뉴스 생성 중...</p>
            <p className="text-sm text-white/50 transition-all duration-700">{loadingMsg}</p>
          </div>
          <div className="flex gap-2">
            {[0,1,2,3,4,5,6,7,8,9].map((i) => (
              <div key={i} style={{ animationDelay: `${i * 0.1}s` }} className="w-2 h-2 rounded-full bg-white/20 animate-pulse" />
            ))}
          </div>
          <p className="text-xs text-white/25">약 15~30초 소요됩니다</p>
        </div>
      )}

      {/* STEP 5: PREVIEW */}
      {step === 'preview' && cardNews && (
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="flex items-start justify-between mb-8 gap-4">
            <div>
              <p className="text-xs text-white/40 mb-1 uppercase tracking-wider">생성 완료</p>
              <h2 className="text-xl font-black">{cardNews.topic}</h2>
              <p className="text-sm text-white/50 mt-1">슬라이드를 클릭하면 개별 다운로드</p>
            </div>
            <button onClick={handleDownloadAll} disabled={isDownloading}
              className="flex-shrink-0 px-6 py-3 rounded-xl font-bold text-sm transition-all bg-gradient-to-r from-cyan-400 to-purple-500 text-black hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20 flex items-center gap-2">
              {isDownloading
                ? <><span className="animate-spin w-4 h-4 border-2 border-black/30 border-t-black rounded-full inline-block" /> 저장 중...</>
                : <>⬇️ 전체 ZIP 다운로드</>}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {cardNews.slides.map((slide, i) => (
              <div key={slide.id} className="group relative">
                <div className="rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-white/30 transition-all"
                  style={{ width: 360, height: 450, transform: 'scale(0.427)', transformOrigin: 'top left', marginBottom: -247 }}
                  onClick={() => handleDownloadOne(i)} title="클릭하여 개별 다운로드">
                  <div ref={(el) => { slideRefs.current[i] = el; }}>
                    <SlideCard slide={slide} theme={theme} pageNum={i + 1} accountName={accountName} />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2 px-0.5 gap-1">
                  <span className="text-xs text-white/40 font-mono flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => { setEditingSlide(editingSlide === i ? null : i); setEditingKeyword(null); }}
                      className={`text-xs transition-colors ${editingSlide === i ? 'text-yellow-400' : 'text-white/40 hover:text-white/70'}`}>
                      ✏️ 수정
                    </button>
                    {slide.imageKeyword && (
                      <button
                        onClick={() => { setEditingKeyword(editingKeyword?.idx === i ? null : { idx: i, value: slide.imageKeyword! }); setEditingSlide(null); }}
                        className={`text-xs transition-colors ${editingKeyword?.idx === i ? 'text-cyan-400' : 'text-white/40 hover:text-cyan-400/70'}`}>
                        🖼 이미지
                      </button>
                    )}
                  </div>
                </div>

                {/* 내용 수정 패널 */}
                {editingSlide === i && (
                  <div className="mt-1 space-y-1.5 bg-white/5 rounded-lg p-2 border border-white/10">
                    {(slide.headline !== undefined) && (
                      <textarea value={slide.headline ?? ''} onChange={(e) => updateSlideField(i, 'headline', e.target.value)}
                        placeholder="헤드라인" rows={2}
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-900 resize-none focus:outline-none focus:border-yellow-400" />
                    )}
                    {(slide.subtitle !== undefined) && (
                      <textarea value={slide.subtitle ?? ''} onChange={(e) => updateSlideField(i, 'subtitle', e.target.value)}
                        placeholder="부제목" rows={2}
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-900 resize-none focus:outline-none focus:border-yellow-400" />
                    )}
                    {(slide.title !== undefined) && (
                      <textarea value={slide.title ?? ''} onChange={(e) => updateSlideField(i, 'title', e.target.value)}
                        placeholder="제목" rows={2}
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-900 resize-none focus:outline-none focus:border-yellow-400" />
                    )}
                    {(slide.body !== undefined) && (
                      <textarea value={slide.body ?? ''} onChange={(e) => updateSlideField(i, 'body', e.target.value)}
                        placeholder="본문" rows={3}
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-900 resize-none focus:outline-none focus:border-yellow-400" />
                    )}
                    {(slide.stat !== undefined) && (
                      <input value={slide.stat ?? ''} onChange={(e) => updateSlideField(i, 'stat', e.target.value)}
                        placeholder="수치 (예: 73%)"
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-900 focus:outline-none focus:border-yellow-400" />
                    )}
                    {(slide.statLabel !== undefined) && (
                      <input value={slide.statLabel ?? ''} onChange={(e) => updateSlideField(i, 'statLabel', e.target.value)}
                        placeholder="수치 설명"
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-900 focus:outline-none focus:border-yellow-400" />
                    )}
                    {slide.items?.map((item, j) => (
                      <input key={j} value={item} onChange={(e) => updateSlideItem(i, j, e.target.value)}
                        placeholder={`실천 방법 ${j + 1}`}
                        className="w-full bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-900 focus:outline-none focus:border-yellow-400" />
                    ))}
                  </div>
                )}

                {/* 이미지 키워드 편집 패널 */}
                {editingKeyword?.idx === i && (
                  <div className="mt-1 flex gap-1">
                    <input
                      value={editingKeyword.value}
                      onChange={(e) => setEditingKeyword({ idx: i, value: e.target.value })}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleRefreshImage(i, editingKeyword.value); }}
                      placeholder="영어 키워드 (예: squat knee)"
                      className="flex-1 bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-900 focus:outline-none focus:border-cyan-400 placeholder-gray-400"
                    />
                    <button
                      onClick={() => handleRefreshImage(i, editingKeyword.value)}
                      disabled={refreshingIdx === i}
                      className="px-2 py-1 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 text-cyan-400 text-xs font-bold transition-colors disabled:opacity-50">
                      {refreshingIdx === i ? '⏳' : '→'}
                    </button>
                  </div>
                )}
                <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: '154px' }}>
                  <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="text-xs text-white font-semibold bg-black/60 px-2 py-1 rounded-lg">⬇ 저장</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mt-6 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-300">{error}</div>
          )}

          <div className="mt-10 p-5 bg-white/4 border border-white/8 rounded-2xl text-sm text-white/50 space-y-1.5">
            <p className="font-semibold text-white/70">📋 사용 방법</p>
            <p>• <strong className="text-white/60">전체 ZIP 다운로드</strong>: 10장이 한 번에 ZIP 파일로 저장됩니다</p>
            <p>• <strong className="text-white/60">개별 저장</strong>: 슬라이드를 클릭하면 그 장만 PNG로 저장됩니다</p>
            <p>• 인스타그램에서 <strong className="text-white/60">새 게시물 → 여러 장 선택</strong>으로 카드뉴스를 올리세요</p>
            <p>• 이미지 크기: <strong className="text-white/60">1080 × 1350px</strong> (인스타 권장 사이즈)</p>
          </div>
        </div>
      )}
    </main>
  );
}
