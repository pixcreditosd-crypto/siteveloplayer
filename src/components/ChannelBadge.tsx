interface ChannelBadgeProps {
  shortCode: string;
  accentColor: string;
  size?: 'sm' | 'md';
}

export function ChannelBadge({
  shortCode,
  accentColor,
  size = 'md',
}: ChannelBadgeProps) {
  const dims =
    size === 'sm' ? 'w-9 h-7 text-[10px]' : 'w-11 h-8 text-[11px]';

  return (
    <div
      className={`${dims} shrink-0 rounded-md flex items-center justify-center font-mono font-medium tracking-tight border border-[#1E3B56] bg-[#0C1A29] text-[#F2F7FC] select-none`}
      style={{
        boxShadow: `inset 0 -2px 0 ${accentColor}`,
      }}
      aria-hidden="true"
    >
      {shortCode}
    </div>
  );
}
