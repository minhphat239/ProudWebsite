import { SectionHeader } from "./ui";
import { DOWNLOAD_URL, APP_VERSION } from "../config";

const steps = [
  {
    no: "01",
    icon: "📥",
    title: "Tải & cài đặt",
    desc: `Tải file RealCrack_Setup.exe (bản ${APP_VERSION}) bằng nút bên dưới rồi chạy — không cần quyền Admin.`,
    button: true,
  },
  {
    no: "02",
    icon: "🖱️",
    title: "Mở Proud",
    desc: "Bấm đúp shortcut \"Proud Executor\" ngoài Desktop. Lần đầu nếu Windows hỏi quyền (UAC), bấm YES để app thêm hosts redirect và loại trừ Defender cho DLL injector.",
    button: false,
  },
  {
    no: "03",
    icon: "🎮",
    title: "Tự động inject",
    desc: "App tự mở Real, mở Roblox (tự tải bản Roblox hỗ trợ nếu máy thiếu) và tự inject. Vào Blox Fruits hoặc game bất kỳ.",
    button: false,
  },
  {
    no: "04",
    icon: "🚀",
    title: "Chạy script",
    desc: "Trong Real Editor mở tab Maru_Free.luau → bấm Execute, hoặc tạo script mới. Dùng thử miễn phí 7 ngày, sau đó cần license.key.",
    button: false,
  },
];

export default function Install() {
  return (
    <section id="install" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Installation Guide"
          title="How to Install Proud"
          desc="Cài đặt rất dễ dàng — chỉ cần làm theo 4 bước sau. Giữ cửa sổ console của app mở trong lúc dùng."
        />

        {/* Warning */}
        <div className="glass mx-auto mt-12 flex max-w-4xl items-start gap-4 rounded-2xl border-gold/50 bg-gold/15 p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/40 text-xl">⚠️</span>
          <p className="leading-relaxed text-stone-800">
            <b className="text-crimson-deep">Quan trọng:</b> Lần đầu chạy trên máy mới, app có thể hỏi quyền
            Admin (UAC) 1–2 lần — hãy bấm <b>YES</b> để app thêm hosts redirect cho injector và loại trừ
            Windows Defender cho DLL injector. Nếu bấm No, quá trình inject có thể thất bại.
          </p>
        </div>

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* connecting line (desktop) */}
          <div className="absolute left-[12%] right-[12%] top-12 hidden h-0.5 bg-gradient-to-r from-crimson/0 via-crimson/40 to-crimson/0 lg:block" />

          {steps.map((s) => (
            <div
              key={s.no}
              className="glass group relative flex flex-col rounded-3xl p-6 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-crimson to-crimson-deep text-2xl shadow-lg shadow-crimson/30">
                  {s.icon}
                </div>
                <span className="text-4xl font-black text-gold/70">{s.no}</span>
              </div>

              <h3 className="mt-6 text-lg font-extrabold text-stone-900">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{s.desc}</p>

              {s.button && (
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold to-[#ffd24d] px-4 py-2.5 text-sm font-bold text-crimson-deep shadow-md shadow-gold/30 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  ⬇ Tải về miễn phí ({APP_VERSION})
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Giao diện Setup mới */}
        <div className="glass mt-14 overflow-hidden rounded-[2rem] p-3">
          <a href="/images/proud-setup.jpg" target="_blank" rel="noopener noreferrer" className="block">
            <img
              src="/images/proud-setup.jpg"
              alt={`Giao diện Setup Proud Executor ${APP_VERSION}`}
              className="w-full rounded-[1.5rem] transition duration-500 hover:scale-[1.01]"
            />
          </a>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-2 pt-4">
            <div>
              <div className="text-base font-bold text-stone-800">
                Giao diện Setup mới ({APP_VERSION})
              </div>
              <div className="mt-1 text-sm leading-relaxed text-stone-600">
                Wizard 5 bước: Welcome → License → Location → Installing → Finish — chọn thư mục cài
                đặt, xem dung lượng cần/trống, thanh tiến trình gradient crimson → gold.
              </div>
            </div>
            <span className="rounded-full bg-gold/25 px-4 py-1.5 text-xs font-bold text-crimson-deep">
              Setup UI
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
