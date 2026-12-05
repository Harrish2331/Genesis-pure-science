import { ExternalIcon, PinIcon } from "@/components/ui/Icons";
import type { Office } from "@/lib/content/types";

/**
 * Office addresses, one card per location: a location pin, the office's
 * heading and its postal lines, each on its own row so the address keeps its
 * shape at every width. Shown on the homepage's contact section and on the
 * Contact page; only confirmed offices with an address are passed in.
 */
export function OfficeCards({ offices, className = "" }: { offices: Office[]; className?: string }) {
  if (!offices.length) return null;
  return (
    <ul className={`grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 md:gap-6 ${className}`} aria-label="Office addresses">
      {offices.map((o, i) => (
        <li
          key={o.id}
          className="card card-hover flex gap-3.5 p-5 sm:gap-5 sm:p-6 md:p-7"
          data-reveal
          style={{ ["--reveal-delay" as string]: i }}
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl bg-mist text-action ring-1 ring-[#d6e7f1]"
            aria-hidden="true"
          >
            <PinIcon size={22} />
          </span>
          <div className="min-w-0">
            <h3 className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[#0b1f5c]">{o.label}</h3>
            <address className="mt-2.5 text-[1rem] not-italic leading-[1.7] text-body">
              {o.lines.filter(Boolean).map((line, j) => (
                <span key={j} className="block">
                  {line}
                </span>
              ))}
            </address>
            {o.mapsUrl ? (
              <a
                href={o.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-action hover:underline"
              >
                Open in Google Maps <ExternalIcon size={15} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
