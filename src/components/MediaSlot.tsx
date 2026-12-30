type MediaSlotProps = {
  slot: string;
  ratio: "4 / 3" | "3 / 2" | "4 / 5" | "3 / 4" | "9 / 16" | "1 / 1" | "16 / 9";
  tone?: "navy" | "sand" | "gold";
  framed?: boolean;
  src?: string;
  alt?: string;
  position?: string;
};

const tones = {
  navy: "bg-ink text-gold",
  sand: "bg-linear-to-br from-sand to-sand-deep text-ink",
  gold: "bg-gold/40 text-ink",
};

export function MediaSlot({ slot, ratio, tone = "sand", framed = true, src, alt = "", position = "center" }: MediaSlotProps) {
  return (
    <div
      className={`relative w-full overflow-hidden ${framed ? "rounded-[20px]" : ""} ${tones[tone]}`}
      style={{ aspectRatio: ratio }}
      data-media-slot={slot}
    >
      {src ? (
        <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
      ) : (
        <svg className="absolute top-1/2 left-1/2 size-[72px] -translate-x-1/2 -translate-y-1/2 opacity-55" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M15 0Q16 14 30 15Q16 16 15 30Q14 16 0 15Q14 14 15 0Z" fill="currentColor" />
        </svg>
      )}
    </div>
  );
}
