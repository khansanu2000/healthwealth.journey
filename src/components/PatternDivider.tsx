interface PatternDividerProps {
  tone?: 'cream' | 'surface' | 'leaf';
}

export function PatternDivider({ tone = 'cream' }: PatternDividerProps) {
  const bgClass =
    tone === 'surface'
      ? 'bg-[#F2EDE2]'
      : tone === 'leaf'
        ? 'bg-[#E9F1E2]'
        : 'bg-[#FAF7F0]';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center py-1 ${bgClass}`}
    >
      <div className="flex w-full max-w-6xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="h-px flex-1 bg-[#E0D9CA]" />
        <svg
          width="88"
          height="16"
          viewBox="0 0 88 16"
          fill="none"
          className="shrink-0 text-[#C4622D]/65"
        >
          <circle cx="8" cy="8" r="1.5" fill="#E3A21A" />
          <path d="M22 3L27 8L22 13L17 8L22 3Z" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="34" cy="8" r="1.5" fill="#1F5C43" opacity="0.65" />
          <path
            d="M44 1.5L49.5 8L44 14.5L38.5 8L44 1.5Z"
            fill="#E3A21A"
            fillOpacity="0.32"
            stroke="#C4622D"
            strokeWidth="1.2"
          />
          <circle cx="44" cy="8" r="1.6" fill="#1F5C43" />
          <circle cx="54" cy="8" r="1.5" fill="#1F5C43" opacity="0.65" />
          <path d="M66 3L71 8L66 13L61 8L66 3Z" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="80" cy="8" r="1.5" fill="#E3A21A" />
        </svg>
        <div className="h-px flex-1 bg-[#E0D9CA]" />
      </div>
    </div>
  );
}
