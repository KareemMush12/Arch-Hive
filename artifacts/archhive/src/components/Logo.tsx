interface LogoProps {
  className?: string;
}

export function Logo({ className = "h-8 w-auto" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 110 100"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ArchHive"
    >
      <path d="M5,88 L50,18 L59,18 L24,88 Z" />
      <path d="M32,88 L52,55 L59,55 L39,88 Z" />
      <path d="M60,88 L60,12 L70,20 L70,88 Z" />
      <path d="M70,42 L76,42 A6,6 0 0 1 82,48 L82,54 L70,54 Z" />
      <path d="M70,88 L70,54 L82,54 L82,88 Z" />
      <path d="M92,88 L92,58 L97,52 L102,58 L102,88 Z" />
    </svg>
  );
}
