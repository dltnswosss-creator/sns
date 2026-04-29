"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Briefcase, GraduationCap } from "lucide-react";

const timeline = [
  {
    year: "2024",
    type: "cert",
    title: "자격증 이름",
    subtitle: "발급 기관",
    icon: Award,
  },
  {
    year: "2023",
    type: "work",
    title: "근무 이력",
    subtitle: "헬스장/센터 이름",
    icon: Briefcase,
  },
  {
    year: "2022",
    type: "cert",
    title: "자격증 이름",
    subtitle: "발급 기관",
    icon: Award,
  },
  {
    year: "2021",
    type: "edu",
    title: "학력/교육",
    subtitle: "학교 또는 교육 기관",
    icon: GraduationCap,
  },
  {
    year: "2020",
    type: "work",
    title: "트레이닝 시작",
    subtitle: "첫 번째 근무지",
    icon: Briefcase,
  },
];

const typeColor = {
  cert: "#C8FF00",
  work: "#FFFFFF",
  edu: "#A0A0A0",
};

export default function PortfolioSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="portfolio"
      ref={ref}
      className="w-full py-32 md:py-44"
      style={{ background: "#0C0C0C" }}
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
            Portfolio
          </p>
          <h2
            className="font-black leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FFFFFF" }}
          >
            이력 &amp; 자격사항
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* 범례 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-6 justify-center mb-12"
          >
            {[
              { label: "자격증", color: "#C8FF00" },
              { label: "경력", color: "#FFFFFF" },
              { label: "학력/교육", color: "#A0A0A0" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: item.color }}
                />
                <span className="text-xs" style={{ color: "#A0A0A0" }}>
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* 타임라인 */}
          <div className="relative">
            {/* 세로 선 */}
            <div
              className="absolute left-[60px] top-0 bottom-0 w-px"
              style={{ background: "#222" }}
            />

            <div className="space-y-10">
              {timeline.map((item, i) => {
                const Icon = item.icon;
                const color = typeColor[item.type as keyof typeof typeColor];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="flex gap-6"
                  >
                    {/* 연도 */}
                    <div className="w-[44px] text-right flex-shrink-0">
                      <span
                        className="text-sm font-bold"
                        style={{ color: "#A0A0A0" }}
                      >
                        {item.year}
                      </span>
                    </div>

                    {/* 아이콘 도트 */}
                    <div className="relative flex-shrink-0">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center relative z-10"
                        style={{
                          background: "#141414",
                          border: `1px solid ${color}`,
                        }}
                      >
                        <Icon size={14} style={{ color }} />
                      </div>
                    </div>

                    {/* 내용 카드 */}
                    <div
                      className="flex-1 p-4 rounded-xl mb-2"
                      style={{ background: "#141414", border: "1px solid #222" }}
                    >
                      <p
                        className="font-bold mb-1"
                        style={{ color: "#FFFFFF" }}
                      >
                        {item.title}
                      </p>
                      <p className="text-sm" style={{ color: "#A0A0A0" }}>
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center text-xs mt-10"
            style={{ color: "#444" }}
          >
            * 이력 및 자격사항은 업데이트 예정입니다
          </motion.p>
        </div>
      </div>
    </section>
  );
}
