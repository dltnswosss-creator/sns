"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Dumbbell, Zap, MessageCircle } from "lucide-react";

const services = [
  {
    icon: Dumbbell,
    title: "1:1 퍼스널 트레이닝",
    description:
      "체형 분석부터 목표 설정, 맞춤 프로그램 구성까지. 트레이너와 함께하는 완전 밀착 1:1 트레이닝.",
    features: ["체형 분석 & 목표 설정", "맞춤형 운동 프로그램", "식단 가이드 제공", "1:1 밀착 관리"],
    cta: "수업 문의하기",
    highlight: true,
  },
  {
    icon: Zap,
    title: "체험 수업",
    description:
      "처음이라 고민되시나요? 1회 체험 수업으로 트레이닝 방식을 직접 경험해보세요.",
    features: ["기초 체력 측정", "트레이닝 스타일 체험", "프로그램 안내", "부담 없는 1회"],
    cta: "체험 예약하기",
    highlight: false,
  },
  {
    icon: MessageCircle,
    title: "온라인 상담",
    description:
      "방문이 어려우신가요? 온라인으로 운동 계획 상담, 식단 조언, Q&A를 제공합니다.",
    features: ["운동 계획 피드백", "식단 조언", "자세 교정 영상 분석", "실시간 Q&A"],
    cta: "상담 신청하기",
    highlight: false,
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      ref={ref}
      className="w-full pt-24 pb-32 md:pt-32 md:pb-44"
      style={{ background: "#080808" }}
    >
      <div className="max-w-7xl mx-auto" style={{ padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        {/* 섹션 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#C8FF00" }}
          >
            Services
          </p>
          <h2
            className="font-black leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FFFFFF" }}
          >
            어떤 도움이 필요하신가요?
          </h2>
        </motion.div>

        {/* 서비스 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group relative p-10 rounded-2xl flex flex-col transition-all duration-300 cursor-pointer"
                style={{
                  background: service.highlight ? "rgba(200,255,0,0.05)" : "#141414",
                  border: service.highlight
                    ? "1px solid rgba(200,255,0,0.3)"
                    : "1px solid #222",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border =
                    "1px solid rgba(200,255,0,0.5)";
                  (e.currentTarget as HTMLDivElement).style.transform =
                    "translateY(-8px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 20px 60px rgba(200,255,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = service.highlight
                    ? "1px solid rgba(200,255,0,0.3)"
                    : "1px solid #222";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                {service.highlight && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                    style={{ background: "#C8FF00", color: "#080808" }}
                  >
                    추천
                  </div>
                )}

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: "rgba(200,255,0,0.1)" }}
                >
                  <Icon size={24} style={{ color: "#C8FF00" }} />
                </div>

                <h3
                  className="font-black text-xl mb-3"
                  style={{ color: "#FFFFFF" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "#A0A0A0" }}
                >
                  {service.description}
                </p>

                <ul className="space-y-2 mb-8 flex-1">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm"
                      style={{ color: "#A0A0A0" }}
                    >
                      <span style={{ color: "#C8FF00" }}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContact}
                  className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-300"
                  style={
                    service.highlight
                      ? { background: "#C8FF00", color: "#080808" }
                      : {
                          background: "transparent",
                          color: "#C8FF00",
                          border: "1px solid rgba(200,255,0,0.3)",
                        }
                  }
                  onMouseEnter={(e) => {
                    if (!service.highlight) {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "rgba(200,255,0,0.1)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!service.highlight) {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                    }
                  }}
                >
                  {service.cta}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
