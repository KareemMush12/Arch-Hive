interface LogoProps {
  className?: string;
}

export function Logo({ className = "h-8 w-auto" }: LogoProps) {
  return (
    <svg
      viewBox="0 35 110 58"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ArchHive"
    >
      <path d="M6.1,81.1 L45,42.2 L52.8,50 L13.9,88.9 Z" />
      <path d="M20.8,81.8 L33.6,69.1 L39.9,75.5 L27.2,88.2 Z" />
      <path d="M58,89 L58,40 L70,48 L70,89 Z" />
      <path d="M70,48 C78,48 82,50 82,56 C82,62 78,62 70,62 Z" />
      <path d="M94,89 L94,58 L102,65 L102,89 Z" />
    </svg>
  );
}
