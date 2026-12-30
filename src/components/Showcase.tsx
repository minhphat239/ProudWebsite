import { useEffect, useState } from "react";
import { SectionHeader, btnPrimary } from "./ui";
import { DOWNLOAD_URL } from "../config";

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

  const big = { src: "/images/proud-main.png", alt: "Giao diện chính của Proud Executor" };
  const small = [
    { src: "/images/proud-editor.png", alt: "Trình soạn script", caption: "Trình soạn script" },
    { src: "/images/proud-inject.png", alt: "Inject và quản lý script", caption: "Inject & quản lý script" },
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
            <span className="text-lg font-bold text-white">Giao diện chính — Proud Executor</span>
            <span className="glass rounded-full px-4 py-1.5 text-xs font-bold text-crimson-deep">
              Phóng to 🔍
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
          desc="Xem Proud Executor hoạt động từ A đến Z — cài đặt, inject và viết script chỉ trong vài phút."
        />

        <div className="glass relative mt-14 overflow-hidden rounded-[2rem] p-3">
          <div className="relative aspect-video overflow-hidden rounded-[1.5rem]">
            <img
              src="/images/proud-editor.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full scale-110 object-cover blur-md"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-crimson-deep/80 via-crimson/50 to-stone-900/70" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <button
                onClick={() => setOpen(true)}
                className="group relative grid h-24 w-24 place-items-center rounded-full bg-gold text-crimson-deep shadow-2xl shadow-black/30 transition duration-300 hover:scale-110"
                aria-label="Phát video demo"
              >
                <span className="absolute inset-0 rounded-full bg-gold animate-pulse-ring" />
                <svg viewBox="0 0 24 24" className="relative ml-1.5 h-10 w-10" fill="currentColor">
                  <path d="M8 5.14v13.72L19 12z" />
                </svg>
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/70 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass relative w-full max-w-lg rounded-3xl p-8 text-center"
          >
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-crimson to-crimson-deep text-3xl">
              🎬
            </div>
            <h3 className="mt-5 text-2xl font-black text-stone-900">Video demo đang được hoàn thiện</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Đội ngũ đang hoàn thiện video hướng dẫn đầy đủ. Trong lúc chờ, bạn có thể tải Proud Executor
              về dùng thử miễn phí 7 ngày và làm theo hướng dẫn cài đặt.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={btnPrimary}>
                Tải về miễn phí
              </a>
              <button
                onClick={() => setOpen(false)}
                className="rounded-2xl px-6 py-3.5 font-semibold text-stone-600 hover:bg-white/70"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
