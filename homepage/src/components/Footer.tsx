"use client";

function InstagramIcon({ size = 16, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}
function YoutubeIcon({ size = 16, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}>
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.75 15.5V8.5l6.5 3.5-6.5 3.5z"/>
    </svg>
  );
}

const SNS_LINKS = {
  instagram: "https://www.instagram.com/REPLACE_INSTAGRAM_ID",
  youtube: "https://www.youtube.com/@REPLACE_CHANNEL_ID",
};

const navLinks = [
  { label: "소개", href: "#about" },
  { label: "프로그램", href: "#services" },
  { label: "이력", href: "#portfolio" },
  { label: "유튜브", href: "#youtube" },
  { label: "문의", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="w-full py-16"
      style={{ background: "#0A0A0A", borderTop: "1px solid #1A1A1A" }}
    >
      <div className="max-w-7xl mx-auto" style={{ padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        {/* 상단 */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
          {/* 브랜드 */}
          <div>
            <p
              className="font-black text-2xl mb-2"
              style={{ color: "#FFFFFF" }}
            >
              운동 순생님
            </p>
            <p className="text-sm mb-1" style={{ color: "#A0A0A0" }}>
              퍼스널 트레이너 이순재
            </p>
            <p className="text-sm" style={{ color: "#A0A0A0" }}>
              010-XXXX-XXXX · dltnswosss@gmail.com
            </p>
          </div>

          {/* 네비게이션 */}
          <div className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm transition-colors duration-200"
                style={{ color: "#A0A0A0", background: "none", border: "none", cursor: "pointer" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = "#C8FF00")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = "#A0A0A0")
                }
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* SNS 아이콘 */}
          <div className="flex gap-3">
            <a
              href={SNS_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: "#1A1A1A", border: "1px solid #222" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#E1306C";
                (e.currentTarget as HTMLAnchorElement).style.border = "1px solid #E1306C";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1A1A1A";
                (e.currentTarget as HTMLAnchorElement).style.border = "1px solid #222";
              }}
            >
              <InstagramIcon size={16} style={{ color: "#FFFFFF" }} />
            </a>
            <a
              href={SNS_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: "#1A1A1A", border: "1px solid #222" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#FF0000";
                (e.currentTarget as HTMLAnchorElement).style.border = "1px solid #FF0000";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1A1A1A";
                (e.currentTarget as HTMLAnchorElement).style.border = "1px solid #222";
              }}
            >
              <YoutubeIcon size={16} style={{ color: "#FFFFFF" }} />
            </a>
          </div>
        </div>

        {/* 하단 */}
        <div
          className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: "1px solid #1A1A1A" }}
        >
          <p className="text-xs" style={{ color: "#444" }}>
            © 2024 운동 순생님 · 이순재. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "#444" }}>
            무단 복제 및 배포 금지
          </p>
        </div>
      </div>
    </footer>
  );
}
