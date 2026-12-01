type Props = { className?: string };

export function ConariMark({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="1" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1" />
      <path d="M12 1.5v6.5M12 16v6.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
