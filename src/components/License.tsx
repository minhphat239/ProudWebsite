import { btnPrimary } from "./ui";
import { DOWNLOAD_URL, DISCORD_URL, FACEBOOK_URL, TRIAL_DAYS, LICENSE_MAX_DAYS } from "../config";

const benefits = [
  { icon: "🎁", text: `Dùng thử miễn phí ${TRIAL_DAYS} ngày — không cần key, mỗi máy 1 lần` },
  { icon: "🔑", text: `License.key gắn HWID máy bạn, tối đa ${LICENSE_MAX_DAYS} ngày mỗi lần cấp` },
  { icon: "🔁", text: "Gia hạn hoặc đổi máy: liên hệ Discord/Facebook, nhận license.key mới" },
  { icon: "⬇️", text: "Cập nhật Real/Roblox mới: admin gửi link, cài đè — license.key cũ dùng tiếp" },
];

export default function License() {
  return (
    <section id="license" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-crimson/15 bg-white/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-crimson backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            License &amp; Liên hệ
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
            Dùng thử {TRIAL_DAYS} ngày — sau đó nhận{" "}
            <span className="text-gradient">license.key</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-600">
            Tải về và dùng thử miễn phí {TRIAL_DAYS} ngày. Khi hết hạn dùng thử, app hiện thông báo kèm{" "}
            <b>MÃ MÁY</b> — gửi mã đó cho admin qua Discord hoặc Facebook để nhận{" "}
            <b>license.key</b> (tối đa {LICENSE_MAX_DAYS} ngày mỗi lần cấp), rồi lưu file cạnh
            RealCrack.exe là dùng tiếp.
          </p>

          <ul className="mt-8 space-y-4">
            {benefits.map((b) => (
              <li key={b.text} className="flex items-center gap-4">
                <span className="glass grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg">
                  {b.icon}
                </span>
                <span className="font-medium text-stone-700">{b.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-crimson/20 blur-3xl" />

          <div className="relative space-y-4 text-center">
            <h3 className="text-2xl font-black text-stone-900">Bắt đầu ngay</h3>
            <p className="text-sm text-stone-500">
              Tải bản mới nhất về, dùng thử {TRIAL_DAYS} ngày miễn phí — không cần đăng ký.
            </p>

            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnPrimary} w-full`}
            >
              ⬇ Tải Proud Executor miễn phí
            </a>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#5865F2] px-4 py-3.5 font-semibold text-white shadow-lg shadow-[#5865F2]/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                💬 Discord
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1877F2] px-4 py-3.5 font-semibold text-white shadow-lg shadow-[#1877F2]/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                📘 Facebook
              </a>
            </div>

            <ol className="mt-6 space-y-2 rounded-2xl bg-white/60 p-4 text-left text-sm leading-relaxed text-stone-700">
              <li>
                <b>1.</b> Hết {TRIAL_DAYS} ngày dùng thử, app hiện thông báo kèm <b>MÃ MÁY</b> (hoặc chạy{" "}
                <code className="rounded bg-stone-900/5 px-1.5 py-0.5">realcrack.bat hwid</code>).
              </li>
              <li>
                <b>2.</b> Gửi MÃ MÁY cho admin qua Discord/Facebook để nhận <b>license.key</b>.
              </li>
              <li>
                <b>3.</b> Lưu <b>license.key</b> vào thư mục cài RealCrack (cạnh RealCrack.exe) rồi chạy lại.
              </li>
            </ol>

            <p className="text-center text-xs text-stone-500">
              Không khảo sát, không đăng ký thuê bao tự động. License tối đa {LICENSE_MAX_DAYS} ngày/lần.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
