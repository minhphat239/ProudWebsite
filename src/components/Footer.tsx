import { Logo } from "./ui";
import { DISCORD_URL, FACEBOOK_URL, APP_VERSION } from "../config";
import { IconFlagVN } from "./icons";

export default function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-8 sm:px-6">
      <div className="glass mx-auto max-w-6xl rounded-[2rem] p-8 sm:p-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <span className="text-lg font-extrabold text-stone-900">
                Proud
              </span>
            </div>
            <p className="mt-4 max-w-xs leading-relaxed text-stone-600">
              Roblox Executor — tỉ lệ UNC 96%, dùng thử miễn phí 7 ngày, tự động inject, license.key theo máy.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-crimson-deep">
              <IconFlagVN className="h-[18px] w-[22px] shrink-0 drop-shadow-sm" />
              Made with pride in Vietnam · {APP_VERSION}
            </p>
          </div>

          <div>
            <h4 className="font-extrabold text-stone-900">Liên kết</h4>
            <ul className="mt-4 space-y-2 text-stone-600">
              <li><a href="#features" className="hover:text-crimson">Tính năng</a></li>
              <li><a href="#showcase" className="hover:text-crimson">Demo</a></li>
              <li><a href="#install" className="hover:text-crimson">Hướng dẫn cài đặt</a></li>
              <li><a href="#license" className="hover:text-crimson">License &amp; Liên hệ</a></li>
              <li><a href="#faq" className="hover:text-crimson">Câu hỏi thường gặp</a></li>
              <li><a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="hover:text-crimson">Discord</a></li>
              <li><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-crimson">Facebook</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-stone-900">Lưu ý</h4>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              Proud là công cụ dành cho mục đích học tập và nghiên cứu. Việc sử dụng công cụ can
              thiệp vào Roblox có thể vi phạm Điều khoản dịch vụ của Roblox và có rủi ro bị khóa tài khoản.
              Hãy chỉ sử dụng trên tài khoản của chính bạn và tự chịu rủi ro — chúng tôi không bảo hành
              tài khoản Roblox.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/80 pt-6 text-center text-sm text-stone-500">
          © 2026 Proud. Bảo lưu mọi quyền.
        </div>
      </div>
    </footer>
  );
}
