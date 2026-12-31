import { SectionHeader } from "./ui";
import { TRIAL_DAYS, LICENSE_MAX_DAYS } from "../config";
import {
  IconGift,
  IconGauge,
  IconBolt,
  IconEditor,
  IconScripts,
  IconKey,
  IconSparkle,
} from "./icons";

const features = [
  {
    Icon: IconGift,
    title: `Dùng thử ${TRIAL_DAYS} ngày miễn phí`,
    desc: `Không cần key để bắt đầu — mỗi máy được dùng thử đủ ${TRIAL_DAYS} ngày, 1 lần duy nhất.`,
    tile: "from-[#c8102e] via-[#e23b4a] to-[#f5b301]",
    shadow: "shadow-crimson/35",
    glow: "from-crimson/20 to-gold/25",
  },
  {
    Icon: IconGauge,
    title: "Tỉ lệ UNC 96%",
    desc: "Hỗ trợ phần lớn hàm UNC, script chạy ổn định trên nhiều loại game khác nhau.",
    tile: "from-[#0f9d58] via-[#12a150] to-[#5bd68a]",
    shadow: "shadow-emerald-600/30",
    glow: "from-emerald-400/25 to-teal-300/25",
  },
  {
    Icon: IconBolt,
    title: "Inject tự động",
    desc: "Mở app là Real + Roblox tự mở và tự inject, không cần cấu hình phức tạp. Auto-reopen khi Roblox thoát/crash.",
    tile: "from-[#f5b301] via-[#ffb61e] to-[#f97316]",
    shadow: "shadow-amber-500/35",
    glow: "from-gold/30 to-orange-300/25",
  },
  {
    Icon: IconEditor,
    title: "Trình soạn script",
    desc: "Editor nhẹ với tô màu cú pháp Lua, tự động thụt dòng và lưu script nhanh chóng.",
    tile: "from-[#7a0a1c] via-[#a30d27] to-[#e23b4a]",
    shadow: "shadow-crimson-deep/35",
    glow: "from-crimson-deep/25 to-coral/20",
  },
  {
    Icon: IconScripts,
    title: "Script có sẵn",
    desc: "Tab Maru_Free.luau trong Editor — mở tab và bấm Execute là dùng, không cần cấu hình auto-run.",
    tile: "from-[#b45309] via-[#e8890c] to-[#f5b301]",
    shadow: "shadow-amber-700/30",
    glow: "from-amber-500/25 to-gold/25",
  },
  {
    Icon: IconKey,
    title: "License.key theo máy",
    desc: `License gắn HWID máy bạn, tối đa ${LICENSE_MAX_DAYS} ngày mỗi lần cấp. Gia hạn hoặc đổi máy chỉ cần liên hệ Discord/Facebook.`,
    tile: "from-[#c8102e] via-[#e23b4a] to-[#ff8a3d]",
    shadow: "shadow-coral/35",
    glow: "from-coral/25 to-gold/25",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Key Features & UI"
          title="Everything You Need. Built Right In."
          desc="Giao diện Proud đơn giản, dễ hiểu và đầy đủ các tính năng mạnh mẽ cho việc viết script Roblox."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.Icon;
            return (
              <article
                key={f.title}
                className="glass group relative overflow-hidden rounded-3xl p-7 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div
                  className={`pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${f.glow} opacity-0 blur-2xl transition duration-500 group-hover:opacity-100`}
                />
                <div
                  className={`relative grid h-16 w-16 place-items-center rounded-[1.3rem] bg-gradient-to-br ${f.tile} text-white shadow-lg ${f.shadow} ring-1 ring-white/60 transition duration-500 group-hover:-rotate-3 group-hover:scale-110`}
                >
                  <span className="pointer-events-none absolute inset-x-2 top-1.5 h-1/3 rounded-full bg-white/30 blur-[1.5px]" />
                  <Icon className="relative h-8 w-8 drop-shadow-[0_1px_2px_rgba(0,0,0,.25)]" />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-white text-crimson shadow-md ring-1 ring-gold/50">
                    <IconSparkle className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="relative mt-6 text-xl font-extrabold text-stone-900">{f.title}</h3>
                <p className="relative mt-2 leading-relaxed text-stone-600">{f.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
