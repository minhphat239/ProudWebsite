import { SectionHeader } from "./ui";
import { TRIAL_DAYS, LICENSE_MAX_DAYS } from "../config";

const features = [
  {
    icon: "🎁",
    title: `Dùng thử ${TRIAL_DAYS} ngày miễn phí`,
    desc: `Không cần key để bắt đầu — mỗi máy được dùng thử đủ ${TRIAL_DAYS} ngày, 1 lần duy nhất.`,
    color: "from-rose-100 to-red-50",
  },
  {
    icon: "✅",
    title: "Tỉ lệ UNC 96%",
    desc: "Hỗ trợ phần lớn hàm UNC, script chạy ổn định trên nhiều loại game khác nhau.",
    color: "from-amber-100 to-yellow-50",
  },
  {
    icon: "⚡",
    title: "Inject tự động",
    desc: "Mở app là Real + Roblox tự mở và tự inject, không cần cấu hình phức tạp. Auto-reopen khi Roblox thoát/crash.",
    color: "from-yellow-100 to-amber-50",
  },
  {
    icon: "📝",
    title: "Trình soạn script",
    desc: "Editor nhẹ với tô màu cú pháp Lua, tự động thụt dòng và lưu script nhanh chóng.",
    color: "from-red-100 to-rose-50",
  },
  {
    icon: "📦",
    title: "Script có sẵn",
    desc: "Tab Maru_Free.luau trong Editor — mở tab và bấm Execute là dùng, không cần cấu hình auto-run.",
    color: "from-orange-100 to-amber-50",
  },
  {
    icon: "🔑",
    title: "License.key theo máy",
    desc: `License gắn HWID máy bạn, tối đa ${LICENSE_MAX_DAYS} ngày mỗi lần cấp. Gia hạn hoặc đổi máy chỉ cần liên hệ Discord/Facebook.`,
    color: "from-rose-100 to-orange-50",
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
          {features.map((f) => (
            <article
              key={f.title}
              className="glass group rounded-3xl p-7 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div
                className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${f.color} text-2xl shadow-inner transition duration-500 group-hover:scale-110 group-hover:rotate-6`}
              >
                {f.icon}
              </div>
              <h3 className="mt-6 text-xl font-extrabold text-stone-900">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-stone-600">{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
