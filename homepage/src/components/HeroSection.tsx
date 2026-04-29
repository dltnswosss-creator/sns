"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* 배경 그라디언트 오버레이 */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(200,255,0,0.06) 0%, transparent 70%)",
        }}
      />

      {/* 트레이너 사진 자리 (사진 준비 후 교체) */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(to right, rgba(8,8,8,0.95) 40%, rgba(8,8,8,0.3) 100%)",
        }}
      >
        {/* 사진 준비되면 아래 img 태그 주석 해제하고 src 경로 교체 */}
        {/* <img
          src="/images/trainer-hero.jpg"
          alt="트레이너 이순재"
          className="absolute inset-0 w-full h-full object-cover object-top"
          style={{ zIndex: -1 }}
        /> */}

        {/* 임시 플레이스홀더 */}
        <div
          className="absolute right-0 top-0 w-1/2 h-full flex items-center justify-center"
          style={{ background: "rgba(20,20,20,0.5)" }}
        >
          <div className="text-center" style={{ color: "#222" }}>
            <div
              className="w-64 h-80 rounded-lg flex items-center justify-center text-sm"
              style={{ border: "2px dashed #333", color: "#444" }}
            >
              <span>트레이너 사진<br />준비 중</span>
            </div>
          </div>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="relative z-10 max-w-7xl mx-auto w-full" style={{ padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        <div className="max-w-2xl">
          {/* 태그라인 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4"
          >
            <span
              className="text-sm font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
              style={{
                color: "#C8FF00",
                border: "1px solid rgba(200,255,0,0.3)",
                background: "rgba(200,255,0,0.05)",
              }}
            >
              퍼스널 트레이너 이순재
            </span>
          </motion.div>

          {/* 메인 헤드라인 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-black leading-none mb-6"
            style={{
              fontSize: "clamp(3rem, 8vw, 6rem)",
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "#FFFFFF" }}>당신의 몸을</span>
            <br />
            <span style={{ color: "#C8FF00" }}>바꿀 준비가</span>
            <br />
            <span style={{ color: "#FFFFFF" }}>됐나요?</span>
          </motion.h1>

          {/* 서브 텍스트 */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-10 text-lg leading-relaxed"
            style={{ color: "#A0A0A0", maxWidth: "480px" }}
          >
            과학적 프로그램과 1:1 밀착 관리로
            <br />
            <strong style={{ color: "#FFFFFF" }}>확실한 변화</strong>를 만들어드립니다.
          </motion.p>

          {/* CTA 버튼 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToContact}
              className="px-8 py-4 font-bold text-base rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: "#C8FF00",
                color: "#080808",
                boxShadow: "0 0 40px rgba(200,255,0,0.3)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 60px rgba(200,255,0,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 40px rgba(200,255,0,0.3)";
              }}
            >
              체험 수업 예약하기 →
            </button>

            <button
              onClick={() =>
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-4 font-semibold text-base rounded-full transition-all duration-300 hover:scale-105"
              style={{
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.2)",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(200,255,0,0.5)";
                (e.currentTarget as HTMLButtonElement).style.color = "#C8FF00";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(255,255,255,0.2)";
                (e.currentTarget as HTMLButtonElement).style.color = "#FFFFFF";
              }}
            >
              더 알아보기
            </button>
          </motion.div>
        </div>
      </div>

      {/* 스크롤 유도 화살표 */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
        }
      >
        <ChevronDown size={32} style={{ color: "#C8FF00", opacity: 0.7 }} />
      </motion.div>
    </section>
  );
}
