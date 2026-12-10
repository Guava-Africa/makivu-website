type IconName = "right" | "up-right" | "up" | "pin" | "layers" | "truck" | "pause" | "play" | "menu" | "close" | "plus" | "shield";

const paths: Record<IconName, React.ReactNode> = {
  right: <path d="M4 12h15m-6-6 6 6-6 6" />,
  "up-right": <path d="M6 18 18 6M8 6h10v10" />,
  up: <path d="M12 19V5m-6 6 6-6 6 6" />,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  truck: <><path d="M6 17H3V6h12v11h-5m5 0h1m4 0h1v-5l-4-4h-2" /><circle cx="8" cy="17" r="2" /><circle cx="18" cy="17" r="2" /></>,
  pause: <path d="M9 5v14m6-14v14" />,
  play: <path d="m9 5 11 7-11 7V5Z" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M5 12h14m-7-7v14" />,
  shield: <path d="M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Zm-3-10 2 2 4-4" />,
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
