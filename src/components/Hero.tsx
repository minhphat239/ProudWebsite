import { btnGhost, btnPrimary } from "./ui";
import { DOWNLOAD_URL, TRIAL_DAYS, LICENSE_MAX_DAYS } from "../config";
import { IconArrowRight, IconBook, IconFlagVN, IconGauge, IconGift, IconSparkle } from "./icons";

const stats = [
  { value: "96%", label: "UNC success rate" },
  { value: String(TRIAL_DAYS), label: "Ngày dùng thử miễn phí" },
  { value: String(LICENSE_MAX_DAYS), label: "Ngày tối đa / license" },
  { value: "0", label: "Khảo sát" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:pt-44">
      {/* soft glowing blobs */}
      <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-crimson/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-96 w-96 rounded-full bg-gold/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Left: copy */}
        <div className="animate-fade-up text-center lg:text-left">
          <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-crimson-deep">
            <IconFlagVN className="h-[18px] w-[22px] shrink-0 drop-shadow-sm" />
            <span>Sản phẩm tự hào do người Việt Nam phát triển</span>
            <IconSparkle className="h-3.5 w-3.5 text-gold" />
          </div>

          <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight text-stone-900 sm:text-6xl lg:text-7xl">
            <span className="text-gradient">Proud</span>
          </h1>
          <h2 className="mt-4 text-xl font-bold text-stone-800 sm:text-2xl">
            Roblox Executor — Dùng thử {TRIAL_DAYS} ngày miễn phí
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg lg:mx-0">
            Proud với tỉ lệ thành công{" "}
            <b className="text-crimson">UNC 96%</b>, tự mở Roblox và tự inject chỉ với 1 cú nhấp chuột.
            Dùng thử miễn phí <b className="text-crimson">{TRIAL_DAYS} ngày</b> — không khảo sát, không
            đăng ký thuê bao tự động. Sau đó chỉ cần <b>license.key</b> theo máy (tối đa{" "}
            {LICENSE_MAX_DAYS} ngày/lần).
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
              Tải về miễn phí
              <IconArrowRight className="h-4 w-4" />
            </a>
            <a href="#install" className={btnGhost}>
              <IconBook className="h-4 w-4" />
              Xem hướng dẫn cài đặt
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-4 py-4 text-center">
                <div className="text-2xl font-black text-crimson">{s.value}</div>
                <div className="mt-1 text-xs font-semibold text-stone-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: product visual */}
        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="glass animate-float rounded-[2rem] p-3">
            <img
              src="images/proud-main.jpg"
              alt="Giao diện Proud"
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
            />
          </div>

          <div className="glass absolute -left-4 top-8 flex items-center gap-3 rounded-2xl px-4 py-3 animate-float-slow sm:-left-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#0f9d58] via-[#12a150] to-[#5bd68a] text-white shadow-lg shadow-emerald-600/30 ring-1 ring-white/50">
              <IconGift className="h-6 w-6" />
            </span>
            <div>
              <div className="text-sm font-extrabold text-stone-900">{TRIAL_DAYS} ngày miễn phí</div>
              <div className="text-xs text-stone-500">Dùng thử không cần key</div>
            </div>
          </div>

          <div className="glass absolute -right-4 bottom-10 flex items-center gap-3 rounded-2xl px-4 py-3 animate-float sm:-right-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#f5b301] via-[#ffb61e] to-[#f97316] text-white shadow-lg shadow-amber-500/35 ring-1 ring-white/50">
              <IconGauge className="h-6 w-6" />
            </span>
            <div>
              <div className="text-sm font-extrabold text-stone-900">UNC 96%</div>
              <div className="text-xs text-stone-500">Tỉ lệ thành công</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
