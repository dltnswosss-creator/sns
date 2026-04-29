"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";

function YoutubeIcon({ size = 20, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}>
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.75 15.5V8.5l6.5 3.5-6.5 3.5z"/>
    </svg>
  );
}

// 유튜브 영상 ID를 여기서 교체하세요
const videos = [
  { id: "REPLACE_VIDEO_ID_1", title: "영상 제목 1", views: "" },
  { id: "REPLACE_VIDEO_ID_2", title: "영상 제목 2", views: "" },
  { id: "REPLACE_VIDEO_ID_3", title: "영상 제목 3", views: "" },
];

// 유튜브 채널 URL을 여기서 교체하세요
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@REPLACE_CHANNEL_ID";

export default function YouTubeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="youtube"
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
            YouTube
          </p>
          <h2
            className="font-black leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FFFFFF" }}
          >
            운동 콘텐츠 보러오기
          </h2>
          <p style={{ color: "#A0A0A0" }}>
            실전 운동법, 식단 팁, 트레이닝 노하우를 공유합니다
          </p>
        </motion.div>

        {/* 영상 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {videos.map((video, i) => (
            <motion.a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group block rounded-2xl overflow-hidden transition-all duration-300"
              style={{
                background: "#141414",
                border: "1px solid #222",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.border =
                  "1px solid rgba(200,255,0,0.3)";
                (e.currentTarget as HTMLAnchorElement).style.transform =
                  "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.border =
                  "1px solid #222";
                (e.currentTarget as HTMLAnchorElement).style.transform =
                  "translateY(0)";
              }}
            >
              {/* 썸네일 */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
                  }}
                />
                {/* 플레이 버튼 오버레이 */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(8,8,8,0.5)" }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: "#C8FF00" }}
                  >
                    <Play size={20} fill="#080808" style={{ color: "#080808" }} />
                  </div>
                </div>
              </div>

              {/* 영상 정보 */}
              <div className="p-4">
                <p className="font-semibold text-sm" style={{ color: "#FFFFFF" }}>
                  {video.title}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* 채널 구독 버튼 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105"
            style={{
              background: "#FF0000",
              color: "#FFFFFF",
            }}
          >
            <YoutubeIcon size={20} />
            유튜브 채널 구독하기
          </a>
        </motion.div>
      </div>
    </section>
  );
}
