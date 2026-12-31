import { SectionHeader } from "./ui";
import { TRIAL_DAYS, LICENSE_MAX_DAYS } from "../config";
import { IconPlus } from "./icons";

const faqs = [
  {
    q: "Proud có mất phí không?",
    a: `Tải về và dùng thử miễn phí ${TRIAL_DAYS} ngày (mỗi máy 1 lần, không cần key). Sau khi hết hạn dùng thử, bạn cần license.key để dùng tiếp — liên hệ admin qua Discord hoặc Facebook. Mỗi lần cấp tối đa ${LICENSE_MAX_DAYS} ngày.`,
  },
  {
    q: "License.key là gì? Tôi có dùng chung với máy khác được không?",
    a: "license.key là file ký số gắn với HWID (mã máy) của bạn — chỉ chạy trên đúng máy đó và có hạn sử dụng. Mỗi lần cấp tối đa 30 ngày; hết hạn app dừng và hiện thông báo kèm MÃ MÁY để bạn gửi admin gia hạn (nhận license.key mới, không cần cài lại).",
  },
  {
    q: "Tôi đổi máy hoặc cài lại Windows thì sao?",
    a: "Chạy realcrack.bat hwid để lấy MÃ MÁY mới rồi gửi admin qua Discord/Facebook để được cấp lại license.key cho máy mới. Cài lại app không reset được thời gian dùng thử.",
  },
  {
    q: "Tỉ lệ UNC 96% nghĩa là gì?",
    a: "UNC (Unified Naming Convention) là bộ tiêu chuẩn đo khả năng tương thích của các hàm executor. 96% là tỉ lệ hàm vượt qua bài kiểm tra nội bộ của chúng tôi và có thể thay đổi theo từng bản cập nhật của Roblox.",
  },
  {
    q: "Cài đặt Proud có khó không?",
    a: "Không. Chỉ cần tải 1 file RealCrack_Setup.exe, chạy và làm theo 4 bước hướng dẫn. Lần đầu trên máy mới, nếu Windows hỏi quyền (UAC) hãy bấm YES để app thêm hosts redirect và loại trừ Defender cho DLL injector.",
  },
  {
    q: "Roblox cập nhật thì sao?",
    a: "App tự tải đúng bản Roblox hỗ trợ nếu máy bạn còn thiếu. Khi có bản cập nhật mới của Proud, admin sẽ gửi link — bạn chỉ cần tải bản mới cài đè, license.key cũ vẫn dùng tiếp (nếu còn hạn).",
  },
  {
    q: "Dùng Proud có bị ban tài khoản Roblox không?",
    a: "Việc dùng công cụ can thiệp vào Roblox có thể vi phạm Điều khoản dịch vụ của Roblox và có rủi ro bị khóa tài khoản. Hãy dùng trên tài khoản của chính bạn và tự chịu rủi ro — chúng tôi không bảo hành tài khoản Roblox.",
  },
  {
    q: "Proud do ai phát triển?",
    a: "Proud được phát triển bởi đội ngũ người Việt Nam với mong muốn mang đến một công cụ đơn giản, ổn định và thân thiện cho cộng đồng Roblox.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeader eyebrow="FAQ" title="Câu hỏi thường gặp" />

        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="glass group rounded-2xl p-5 transition open:bg-white/75 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-stone-900 sm:text-lg">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-crimson to-[#e23b4a] text-white shadow-md shadow-crimson/30 ring-1 ring-white/50 transition duration-300 group-open:rotate-45">
                  <IconPlus className="h-4 w-4" />
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-stone-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
