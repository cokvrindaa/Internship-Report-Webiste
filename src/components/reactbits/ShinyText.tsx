interface ShinyTextProps {
  text: string;
  className?: string;
}

export function ShinyText({ text, className = '' }: ShinyTextProps) {
  return (
    <span
      className={`shiny-text inline-block bg-gradient-to-r from-[#0f0f0f] via-[#737373] to-[#0f0f0f] bg-clip-text text-transparent ${className}`}
    >
      {text}
    </span>
  );
}
