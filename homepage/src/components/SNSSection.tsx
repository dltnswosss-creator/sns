"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
function InstagramIcon({ size = 24, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}
function YoutubeIcon({ size = 24, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}>
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.75 15.5V8.5l6.5 3.5-6.5 3.5z"/>
    </svg>
  );
}

// SNS 링크를 여기서 교체하세요
const SNS_LINKS = {
  instagram: "https://www.instagram.com/REPLACE_INSTAGRAM_ID",
  youtube: "https://www.youtube.com/@REPLACE_CHANNEL_ID",
};

const links = [
  {
    name: "Instagram",
    handle: "@운동순생님",
    description: "일상 운동 팁 & 트레이닝 영상",
    icon: InstagramIcon,
    url: SNS_LINKS.instagram,
    color: "#E1306C",
    gradient: "linear-gradient(135deg, #833AB4, #E1306C, #F77737)",
  },
  {
    name: "YouTube",
    handle: "운동 순생님",
    description: "운동법, 식단, 트레이닝 노하우",
    icon: YoutubeIcon,
    url: SNS_LINKS.youtube,
    color: "#FF0000",
    gradient: "linear-gradient(135deg, #FF0000, #CC0000)",
  },
];

export default function SNSSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="sns"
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
            Follow
          </p>
          <h2
            className="font-black leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FFFFFF" }}
          >
            SNS에서도 만나요
          </h2>
          <p style={{ color: "#A0A0A0" }}>
            매일 운동 팁과 동기부여 콘텐츠를 공유합니다
          </p>
        </motion.div>

        {/* SNS 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {links.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group flex items-center gap-5 p-6 rounded-2xl transition-all duration-300"
                style={{
                  background: "#141414",
                  border: "1px solid #222",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "translateY(-4px)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 20px 50px rgba(0,0,0,0.3)`;
                  (e.currentTarget as HTMLAnchorElement).style.border = `1px solid rgba(255,255,255,0.1)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLAnchorElement).style.border = "1px solid #222";
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: link.gradient }}
                >
                  <Icon size={26} style={{ color: "#FFFFFF" }} />
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className="font-black text-lg"
                    style={{ color: "#FFFFFF" }}
                  >
                    {link.name}
                  </p>
                  <p className="text-sm font-medium" style={{ color: link.color }}>
                    {link.handle}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#A0A0A0" }}>
                    {link.description}
                  </p>
                </div>

                <svg
                  className="flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A0A0A0"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
