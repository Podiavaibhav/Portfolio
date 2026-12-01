type IconProps = { className?: string };

const shared = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const;

export function WorkIcon({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      <path d="M3 12.5h18" />
    </svg>
  );
}

export function ExperienceIcon({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <rect x="4" y="3.5" width="12" height="16.5" rx="1.5" />
      <path d="M16 9h3.5a.5.5 0 0 1 .5.5V20" />
      <path d="M7.5 7.5h5M7.5 11h5M7.5 14.5h5" />
      <path d="M3 20h18" />
    </svg>
  );
}

export function SkillsIcon({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 16.7 9 5 9-5" />
    </svg>
  );
}

export function ContactIcon({ className }: IconProps) {
  return (
    <svg {...shared} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 7.3 5.4a2 2 0 0 0 2.4 0L20.5 7" />
    </svg>
  );
}
