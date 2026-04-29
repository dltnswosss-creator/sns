"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 2000, bounce: 0 });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) motionValue.set(target);
  }, [isInView, motionValue, target]);

  useEffect(() => {
    return spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = Math.floor(v) + suffix;
    });
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { label: "트레이닝 경력", value: 5, suffix: "년+" },
  { label: "누적 수강생", value: 200, suffix: "명+" },
  { label: "보유 자격증", value: 5, suffix: "개+" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="w-full pt-32 pb-44 md:pt-44 md:pb-56"
      style={{ background: "#080808" }}
    >
      <div className="max-w-7xl mx-auto" style={{ padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          {/* 왼쪽: 프로필 사진 */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div
              className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden"
              style={{ background: "#141414", border: "1px solid #222" }}
            >
              <img
                src="/profile.jpg"
                alt="트레이너 이순재"
                className="w-full h-full object-cover"
              />

              {/* 포인트 컬러 데코 */}
              <div
                className="absolute top-4 right-4 w-16 h-1 rounded-full"
                style={{ background: "#C8FF00" }}
              />
            </div>

            {/* 플로팅 배지 */}
            <div
              className="absolute bottom-4 right-4 px-6 py-4 rounded-2xl"
              style={{ background: "#141414", border: "1px solid #333" }}
            >
              <p className="text-xs" style={{ color: "#A0A0A0" }}>
                퍼스널 트레이너
              </p>
              <p className="font-black text-xl" style={{ color: "#C8FF00" }}>
                이순재
              </p>
            </div>
          </motion.div>

          {/* 오른쪽: 소개 텍스트 */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            <p
              className="text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ color: "#C8FF00" }}
            >
              About
            </p>
            <h2
              className="font-black mb-6 leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FFFFFF" }}
            >
              운동으로 삶을
              <br />
              바꾸는 트레이너
            </h2>
            <p className="mb-4 leading-relaxed" style={{ color: "#A0A0A0" }}>
              안녕하세요, 퍼스널 트레이너 이순재입니다.
              단순히 운동을 가르치는 것을 넘어,
              여러분의 목표와 라이프스타일에 맞는
              <strong style={{ color: "#FFFFFF" }}> 맞춤형 트레이닝</strong>을 제공합니다.
            </p>
            <p className="mb-10 leading-relaxed" style={{ color: "#A0A0A0" }}>
              과학적 근거 기반의 프로그램으로 체형 교정부터 근력 향상,
              다이어트까지 <strong style={{ color: "#FFFFFF" }}>확실한 결과</strong>를 만들어드립니다.
            </p>

            {/* 트레이닝 철학 */}
            <div
              className="p-6 rounded-xl mb-10"
              style={{
                background: "#141414",
                borderLeft: "3px solid #C8FF00",
              }}
            >
              <p className="text-sm mb-1" style={{ color: "#A0A0A0" }}>
                트레이닝 철학
              </p>
              <p className="font-bold text-lg" style={{ color: "#FFFFFF" }}>
                &ldquo;포기하지 않으면 반드시 변한다&rdquo;
              </p>
            </div>

            {/* 숫자 통계 */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p
                    className="font-black mb-1"
                    style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "#C8FF00" }}
                  >
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs" style={{ color: "#A0A0A0" }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
