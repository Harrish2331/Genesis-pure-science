import Image from "next/image";

/**
 * Collaborative partners, in the order Genesis gave: Zafieon, then Pelagic.
 *
 * Both logos are the original artwork, unaltered:
 *  - Zafieon Pharma: the official stacked lockup, copied from the Zafieon
 *    Pharma project's brand folder (logo-stacked.svg).
 *  - Pelagic Biotech: the file Genesis uploaded (public/partners/pelagic.jpeg).
 *
 * Both are stacked lockups, so they sit naturally side by side. They are
 * shown with object-fit: contain, so neither is stretched or cut. The Pelagic
 * file carries a wide white margin around its mark (the artwork fills about
 * 61% of its height), so its image is drawn larger by `zoom`: only the blank
 * white margin runs into the card's padding, the mark itself is never cut, and
 * the two marks read at the same size.
 */
const PARTNERS = [
  {
    name: "Zafieon Pharma",
    src: "/partners/zafieon-pharma-logo.svg",
    width: 4523,
    height: 2599,
    alt: "Zafieon Pharma logo",
    zoom: 1,
    svg: true,
  },
  {
    name: "Pelagic Biotech",
    src: "/partners/pelagic.jpeg",
    width: 1600,
    height: 1142,
    alt: "Pelagic Biotech logo",
    zoom: 1.75,
    svg: false,
  },
] as const;

export function CollaborativePartners() {
  return (
    <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:gap-6 lg:gap-8" aria-label="Collaborative partners">
      {PARTNERS.map((p, i) => (
        <li
          key={p.name}
          className="card card-hover group flex flex-col items-center overflow-hidden"
          data-reveal
          style={{ ["--reveal-delay" as string]: i }}
        >
          <div className="flex h-32 w-full items-center justify-center overflow-hidden px-4 py-5 sm:h-44 sm:px-8 sm:py-7 lg:h-52 lg:px-12 lg:py-9">
            <Image
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              // SVG artwork is served as-is: it is already vector-sharp at any size.
              unoptimized={p.svg}
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 36vw, 42vw"
              className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
              style={p.zoom !== 1 ? { transform: `scale(${p.zoom})` } : undefined}
            />
          </div>
          <p className="w-full border-t border-line px-3 py-3 text-center text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-slate sm:py-4 sm:text-xs">
            {p.name}
          </p>
        </li>
      ))}
    </ul>
  );
}
