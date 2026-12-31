// Proud — bộ icon vẽ riêng (không dùng emoji mặc định).
// Phong cách: nét bo tròn dày, duotone (fill trong suốt + nét đậm), điểm nhấn sparkle 4 cánh đặc trưng.
// Mọi icon dùng currentColor để đặt trên tile gradient crimson → gold hoặc màu bất kỳ.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...p }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...p}
    >
      {children}
    </svg>
  );
}

/** Sparkle 4 cánh — dấu hiệu nhận diện của bộ icon Proud. */
export function IconSparkle(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M12 2.4c.72 4.75 2.5 6.53 7.25 7.25-4.75.72-6.53 2.5-7.25 7.25-.72-4.75-2.5-6.53-7.25-7.25C9.5 8.93 11.28 7.15 12 2.4z" />
      <path d="M18.7 14.6c.32 2.1 1.1 2.88 3.2 3.2-2.1.32-2.88 1.1-3.2 3.2-.32-2.1-1.1-2.88-3.2-3.2 2.1-.32 2.88-1.1 3.2-3.2z" opacity=".7" />
    </svg>
  );
}

export function IconGift(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="4" y="10.6" width="16" height="10.2" rx="2.5" fill="currentColor" fillOpacity=".16" />
      <path d="M4 10.6h16M5.2 10.6V8.3c0-1 .8-1.9 1.9-1.9h9.8c1 0 1.9.8 1.9 1.9v2.3" />
      <path d="M12 6.4v14.4" />
      <path d="M12 6.4C10.3 3.5 7 3.8 7 5.9c0 1.7 2.3 2.3 5 .5z" fill="currentColor" fillOpacity=".26" />
      <path d="M12 6.4c1.7-2.9 5-2.6 5-.5 0 1.7-2.3 2.3-5 .5z" fill="currentColor" fillOpacity=".26" />
      <path d="M12 13l1.05 1.05L12 15.1l-1.05-1.05z" fill="currentColor" stroke="none" />
      <path d="M19.6 2.4l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconGauge(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4 16.3a8 8 0 1 1 16 0" strokeOpacity=".3" />
      <path d="M4 16.3a8 8 0 0 1 14.6-4.6" strokeWidth="2.3" />
      <path d="M12 16.3l4.3-4.5" strokeWidth="2" />
      <circle cx="12" cy="16.3" r="1.8" fill="currentColor" stroke="none" />
      <path d="M6 19h12" />
      <path d="M18.9 2.5l.52 1.58 1.58.52-1.58.52-.52 1.58-.52-1.58-1.58-.52 1.58-.52z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconBolt(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M20 12a8 8 0 1 1-2.34-5.66" strokeOpacity=".38" strokeWidth="2" />
      <path d="M17.7 2.3v4.1h4.1" strokeWidth="2" />
      <path d="M12.9 7.1l-3.7 5.4h3.1l-.9 4.5 3.9-5.6h-3.1z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconEditor(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="4.2" width="18" height="15.6" rx="3.4" fill="currentColor" fillOpacity=".14" />
      <path d="M3.4 8.5h17.2" />
      <circle cx="6.4" cy="6.35" r=".6" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="6.35" r=".6" fill="currentColor" stroke="none" />
      <path d="M9.3 12l-2.3 2.2 2.3 2.2M14.7 12l2.3 2.2-2.3 2.2M13.2 11.2l-2.3 6" strokeWidth="1.9" />
    </Svg>
  );
}

export function IconScripts(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M6.6 3.8h9a2.4 2.4 0 0 1 2.4 2.4v11.6a2.4 2.4 0 0 1-2.4 2.4h-9A2.4 2.4 0 0 1 4.2 17.8V6.2a2.4 2.4 0 0 1 2.4-2.4z" fill="currentColor" fillOpacity=".14" />
      <path d="M7.6 8.3h4.6M7.6 11.4h3" />
      <path d="M15.7 8.7l1.1 2.2 2.4.35-1.75 1.7.42 2.4-2.17-1.15-2.17 1.15.42-2.4-1.75-1.7 2.4-.35z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconKey(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="8.1" cy="15.9" r="4.2" fill="currentColor" fillOpacity=".16" />
      <path d="M11.2 13L19 5.2M15.9 8.3l2.3 2.3M13.4 10.8l2 2" strokeWidth="2" />
      <circle cx="8.1" cy="15.9" r="1.35" fill="currentColor" stroke="none" />
      <path d="M19.7 2.4l.48 1.42 1.42.48-1.42.48-.48 1.42-.48-1.42-1.42-.48 1.42-.48z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconDownload(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 3.3v10.4M8.1 10l3.9 4.1L15.9 10" strokeWidth="2" />
      <path d="M4.5 15.2v2.5A2.3 2.3 0 0 0 6.8 20h10.4a2.3 2.3 0 0 0 2.3-2.3v-2.5" />
      <path d="M8.6 17.4h6.8" opacity=".45" />
    </Svg>
  );
}

export function IconCursor(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5.6 4l11.7 6.5-5.1 1.4-1.6 5.1z" fill="currentColor" fillOpacity=".2" />
      <path d="M5.6 4l11.7 6.5-5.1 1.4-1.6 5.1z" strokeWidth="1.9" />
      <path d="M15.5 14.5l3.9 3.9M17.4 10.6l3.4-1M13.3 18.2l-1 3.2" strokeWidth="2" />
    </Svg>
  );
}

export function IconGamepad(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M7.4 8.3h9.2a4.5 4.5 0 0 1 4.3 3.2l.9 3.1a2.7 2.7 0 0 1-4.7 2.4l-1.4-1.5H8.3l-1.4 1.5a2.7 2.7 0 0 1-4.7-2.4l.9-3.1a4.5 4.5 0 0 1 4.3-3.2z" fill="currentColor" fillOpacity=".14" />
      <path d="M7.9 11.2v3.2M6.3 12.8h3.2" strokeWidth="2" />
      <circle cx="15.2" cy="11.7" r=".95" fill="currentColor" stroke="none" />
      <circle cx="17.1" cy="13.6" r=".95" fill="currentColor" stroke="none" />
      <path d="M13 16.8h-1.6" opacity=".55" />
    </Svg>
  );
}

export function IconRocket(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M14.7 4.1c2.8-.9 4.7-.6 5.2-.1.5.5.8 2.4-.1 5.2l-6.4 6.4-5.1-5.1z" fill="currentColor" fillOpacity=".16" />
      <circle cx="15.7" cy="8.3" r="1.6" />
      <path d="M9.2 10.5l-2.7.3-1.8 2.5 3.3.5M13.5 15.8l-.3 2.7-2.5 1.8-.5-3.3" />
      <path d="M8.6 15.4c-1.5.2-3 1.2-3.8 3.6 2.4-.8 3.4-2.3 3.8-3.8z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconShieldAlert(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 3.1l7.2 2.6v5.6c0 4.2-2.9 7.4-7.2 9.6-4.3-2.2-7.2-5.4-7.2-9.6V5.7z" fill="currentColor" fillOpacity=".16" />
      <path d="M12 8.2v4.4" strokeWidth="2.1" />
      <circle cx="12" cy="15.5" r=".95" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconRefresh(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M19.7 12a7.7 7.7 0 0 1-13.1 5.4M4.3 12a7.7 7.7 0 0 1 13.1-5.4" strokeWidth="2" />
      <path d="M4.3 4v4.5h4.5M19.7 20v-4.5h-4.5" strokeWidth="2" />
      <path d="M12 8.9l.85 1.75 1.95.3-1.4 1.35.32 1.95L12 13.35l-1.72.9.32-1.95-1.4-1.35 1.95-.3z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconBook(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4.5 5.4c2.7-.6 5.2-.2 7.5 1.2 2.3-1.4 4.8-1.8 7.5-1.2v12.2c-2.7-.6-5.2-.2-7.5 1.2-2.3-1.4-4.8-1.8-7.5-1.2z" fill="currentColor" fillOpacity=".14" />
      <path d="M12 6.6v12.2" />
      <path d="M7.2 9.4c1.1-.1 2.1.1 3.2.6M7.2 12.4c1.1-.1 2.1.1 3.2.6M16.8 9.4c-1.1-.1-2.1.1-3.2.6" opacity=".75" />
    </Svg>
  );
}

export function IconZoom(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="10.5" cy="10.5" r="6.3" fill="currentColor" fillOpacity=".14" />
      <path d="M15.4 15.4l5.2 5.2" strokeWidth="2.3" />
      <path d="M10.5 7.7v5.6M7.7 10.5h5.6" strokeWidth="2" />
    </Svg>
  );
}

export function IconPlus(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 5v14M5 12h14" strokeWidth="2.3" />
    </Svg>
  );
}

export function IconArrowRight(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4.5 12h13.6M12.7 6.1l5.9 5.9-5.9 5.9" strokeWidth="2" />
    </Svg>
  );
}

export function IconPlay(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M8 5.15v13.7L19 12z" />
    </svg>
  );
}

export function IconFlagVN(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <rect x="2" y="4" width="20" height="16" rx="4" fill="#da251d" />
      <path
        fill="#ffcd00"
        d="M12 7.1l1.5 3.2 3.45.42-2.55 2.35.68 3.42L12 14.75l-3.08 1.74.68-3.42-2.55-2.35 3.45-.42z"
      />
    </svg>
  );
}

export function IconDiscord(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.1.1 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.1 16.1 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09a.1.1 0 0 0-.07-.03c-1.5.26-2.93.71-4.27 1.33a.1.1 0 0 0-.03.02c-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05a16 16 0 0 0 5.24 2.65c.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01a16 16 0 0 0 5.25-2.65c.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95a.1.1 0 0 0-.04-.02M8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12m6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12" />
    </svg>
  );
}

export function IconFacebook(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M13.6 21v-7.4h2.5l.4-2.9h-2.9V8.8c0-.85.24-1.43 1.45-1.43h1.55V4.78c-.27-.04-1.19-.12-2.26-.12-2.24 0-3.77 1.37-3.77 3.87v2.16H8.1v2.9h2.47V21z" />
    </svg>
  );
}
