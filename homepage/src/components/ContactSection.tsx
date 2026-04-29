"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Clock, MapPin } from "lucide-react";

// Tally.so 폼 URL을 여기서 교체하세요
const TALLY_FORM_URL = "https://tally.so/embed/REPLACE_FORM_ID?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

const info = [
  {
    icon: MessageCircle,
    label: "카카오톡 / 문자",
    value: "010-XXXX-XXXX",
  },
  {
    icon: Clock,
    label: "운영 시간",
    value: "평일 06:00 - 22:00",
  },
  {
    icon: MapPin,
    label: "지역",
    value: "서울 / 위치 추가 예정",
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="w-full py-32 md:py-44"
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
            Contact
          </p>
          <h2
            className="font-black leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FFFFFF" }}
          >
            지금 바로 시작하세요
          </h2>
          <p style={{ color: "#A0A0A0" }}>
            체험 수업 예약 또는 PT 문의를 남겨주세요.
            <br />
            24시간 내 답변드립니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* 왼쪽: 연락처 정보 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2"
          >
            <div className="space-y-4 mb-10">
              {info.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{ background: "#141414", border: "1px solid #222" }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(200,255,0,0.1)" }}
                    >
                      <Icon size={18} style={{ color: "#C8FF00" }} />
                    </div>
                    <div>
                      <p className="text-xs mb-1" style={{ color: "#A0A0A0" }}>
                        {item.label}
                      </p>
                      <p className="font-semibold text-sm" style={{ color: "#FFFFFF" }}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 강조 메시지 */}
            <div
              className="p-6 rounded-xl"
              style={{
                background: "rgba(200,255,0,0.05)",
                border: "1px solid rgba(200,255,0,0.2)",
              }}
            >
              <p className="font-black text-lg mb-2" style={{ color: "#C8FF00" }}>
                첫 수업이 걱정되시나요?
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "#A0A0A0" }}>
                처음이라 막막하셔도 괜찮아요.
                체험 수업에서 현재 상태를 함께 파악하고
                목표를 설정해드립니다.
              </p>
            </div>
          </motion.div>

          {/* 오른쪽: Tally.so 폼 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl overflow-hidden p-8"
              style={{ background: "#141414", border: "1px solid #222" }}
            >
              {/* Tally.so 폼이 준비되면 아래 iframe 활성화 */}
              {/* <iframe
                src={TALLY_FORM_URL}
                width="100%"
                height="500"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                title="PT 문의 및 예약 폼"
                style={{ background: "transparent" }}
              /> */}

              {/* 폼 준비 전 임시 표시 */}
              <div className="text-center py-16">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(200,255,0,0.1)" }}
                >
                  <MessageCircle size={32} style={{ color: "#C8FF00" }} />
                </div>
                <p className="font-bold text-lg mb-2" style={{ color: "#FFFFFF" }}>
                  예약 폼 연동 예정
                </p>
                <p className="text-sm mb-6" style={{ color: "#A0A0A0" }}>
                  Tally.so 계정 생성 후 폼 ID를 알려주시면
                  <br />
                  바로 연동해드립니다
                </p>
                <a
                  href="https://tally.so"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105"
                  style={{ background: "#C8FF00", color: "#080808" }}
                >
                  Tally.so 무료 가입 →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
