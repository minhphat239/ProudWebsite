import { useEffect, useState } from "react";
import { SectionHeader, btnGold } from "./ui";
import { APP_VERSION, DEMO_VIDEO_URL, DOWNLOAD_URL } from "../config";
import { IconDownload, IconPlay, IconSparkle, IconZoom } from "./icons";

function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-stone-900/70 p-4 backdrop-blur-md"
    >
      <img
        src={src}
        alt={alt}
        className="max-h-[90vh] max-w-full rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        onClick={onClose}
        className="glass absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full text-xl font-bold text-crimson-deep"
        aria-label="Đóng"
      >
        ×
      </button>
    </div>
  );
}

export function Showcase() {
  const [active, setActive] = useState<{ src: string; alt: string } | null>(null);

  const big = { src: "images/proud-main.jpg", alt: "Giao diện chính của Proud" };
  const small = [
    { src: "images/proud-editor.jpg", alt: "Trình soạn script", caption: "Trình soạn script" },
    { src: "images/proud-inject.jpg", alt: "Inject và quản lý script", caption: "Inject & quản lý script" },
  ];

  return (
    <section id="showcase" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="See Proud in Action"
          title="Xem Proud hoạt động thực tế"
          desc="Nhấp vào ảnh để xem chi tiết từng phần của giao diện."
        />

        {/* Big picture */}
        <button
          onClick={() => setActive(big)}
          className="glass group relative mt-14 block w-full overflow-hidden rounded-[2rem] p-3 text-left transition duration-500 hover:-translate-y-1 hover:shadow-2xl"
        >
          <img
            src={big.src}
            alt={big.alt}
            className="aspect-[16/9] w-full rounded-[1.5rem] object-cover transition duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-b-[1.5rem] bg-gradient-to-t from-stone-900/70 to-transparent px-6 pb-4 pt-16">
            <span className="text-lg font-bold text-white">Giao diện chính — Proud</span>
            <span className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-crimson-deep">
              Phóng to
              <IconZoom className="h-3.5 w-3.5" />
            </span>
          </div>
        </button>

        {/* Two smaller pictures */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {small.map((s) => (
            <button
              key={s.src}
              onClick={() => setActive({ src: s.src, alt: s.alt })}
              className="glass group relative overflow-hidden rounded-[2rem] p-3 text-left transition duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <img
                src={s.src}
                alt={s.alt}
                className="aspect-[4/3] w-full rounded-[1.5rem] object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="px-3 pb-2 pt-4 text-base font-bold text-stone-800">{s.caption}</div>
            </button>
          ))}
        </div>
      </div>

      {active && <Lightbox src={active.src} alt={active.alt} onClose={() => setActive(null)} />}
    </section>
  );
}

export function Tutorial() {
  const [open, setOpen] = useState(false);

  return (
    <section id="tutorial" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Tutorial"
          title="Watch the Full Demo"
          desc="Xem Proud hoạt động từ A đến Z — cài đặt, inject và viết script chỉ trong vài phút."
        />

        <div className="glass relative mt-14 overflow-hidden rounded-[2rem] p-3">
          <div className="relative aspect-video overflow-hidden rounded-[1.5rem]">
            <img
              src="images/proud-editor.jpg"
              alt=""
              aria-hidden="true"
              className="h-full w-full scale-110 object-cover blur-md"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-crimson-deep/80 via-crimson/50 to-stone-900/70" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <button
                onClick={() => setOpen(true)}
                className="group relative grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-gold via-[#ffd24d] to-[#f5b301] text-crimson-deep shadow-2xl shadow-black/40 ring-4 ring-white/30 transition duration-300 hover:scale-110"
                aria-label="Phát video demo"
              >
                <span className="absolute inset-0 rounded-full bg-gold animate-pulse-ring" />
                <IconSparkle className="absolute -left-3 -top-2 h-6 w-6 text-white drop-shadow" />
                <IconSparkle className="absolute -bottom-1 -right-3 h-4 w-4 text-gold-soft drop-shadow" />
                <IconPlay className="relative ml-1.5 h-10 w-10" />
              </button>
              <h3 className="mt-6 text-2xl font-black sm:text-3xl">Watch the Full Demo</h3>
              <p className="mt-2 max-w-md px-6 text-sm text-white/85 sm:text-base">
                Cài đặt • Inject • Viết script
              </p>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass relative w-full max-w-4xl rounded-3xl p-3"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Đóng video"
              className="absolute -right-3 -top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-crimson to-crimson-deep text-xl font-bold text-white shadow-xl shadow-crimson/40 transition hover:scale-105"
            >
              ×
            </button>
            <video
              src={DEMO_VIDEO_URL}
              poster="images/proud-main.jpg"
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-[1.4rem] bg-stone-950 object-contain shadow-2xl"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-1 pt-4">
              <div>
                <div className="text-base font-extrabold text-stone-900">
                  Proud — Video demo cài đặt &amp; inject
                </div>
                <div className="mt-1 text-xs leading-relaxed text-stone-500">
                  Video quay trực tiếp trên Proud Executor {APP_VERSION}: Setup wizard 5 bước (Welcome →
                  License → Location → Installing → Finish) → giao diện Proud rực rỡ → tự động inject Roblox.
                </div>
              </div>
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={`${btnGold} px-5 py-2.5 text-sm`}
              >
                <IconDownload className="h-4 w-4" />
                Tải Proud {APP_VERSION}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
