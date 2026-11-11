import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Swipeable photo gallery for one shop listing (scroll-snap + arrows + dots). */
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const { t } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + images.length) % images.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="group/gallery relative overflow-hidden bg-surface">
      <div
        ref={track}
        onScroll={onScroll}
        className="flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-roledescription="carousel"
        aria-label={name}
      >
        {images.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt={many ? `${name} — ${t("shop.photo")} ${i + 1}/${images.length}` : name}
            loading="lazy"
            draggable={false}
            width={896}
            height={1152}
            className="h-full w-full shrink-0 snap-center object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        ))}
      </div>

      {many && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={t("shop.prev")}
            className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-border/60 bg-background/70 text-foreground opacity-100 backdrop-blur-sm transition-opacity hover:border-ring/60 md:opacity-0 md:group-hover/gallery:opacity-100 md:focus-visible:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={t("shop.next")}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-border/60 bg-background/70 text-foreground opacity-100 backdrop-blur-sm transition-opacity hover:border-ring/60 md:opacity-0 md:group-hover/gallery:opacity-100 md:focus-visible:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span className="label-tech absolute right-3 top-3 bg-background/70 px-2 py-1 text-[10px] backdrop-blur-sm">
            {index + 1}/{images.length}
          </span>

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`${t("shop.photo")} ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-5 bg-foreground" : "w-1.5 bg-foreground/40 hover:bg-foreground/70",
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
