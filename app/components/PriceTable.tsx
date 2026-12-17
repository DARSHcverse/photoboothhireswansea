import {
  ALWAYS_INCLUDED,
  BOOTH_LABELS,
  BOOTH_ORDER,
  HOURS,
  NO_HIDDEN_FEES,
  POPULAR_HOURS,
  PRICES,
  UNLOCKED_AT,
  formatGBP,
  type BoothType,
  type Hours,
} from "@/lib/pricing";

interface PriceTableProps {
  /** Booths that suit this event, in display order. Defaults to all three. */
  booths?: BoothType[];
  /** Row marked "Recommended"; e.g. 4 for weddings. Defaults to POPULAR_HOURS (3). */
  popularHours?: Hours;
  /** One line under the table, e.g. "4 hours suits most weddings…". */
  note?: string;
  /** Accessible caption (visually hidden). */
  caption?: string;
  /** Show the "what's included" summary. On by default. */
  showIncluded?: boolean;
}

/** "Online gallery" -> "online gallery", but "USB digital images" stays. */
function lowerFirst(text: string): string {
  return /^[A-Z]{2}/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
}

function asSentence(items: string[]): string {
  return items.map(lowerFirst).join(", ");
}

/** UNLOCKED_AT grouped by hours: [[3, ["Online gallery"]], [4, [...]]]. */
function unlockedByHours(): [Hours, string[]][] {
  const map = new Map<Hours, string[]>();
  for (const { hours, label } of UNLOCKED_AT) {
    map.set(hours, [...(map.get(hours) ?? []), label]);
  }
  return [...map.entries()].sort(([a], [b]) => a - b);
}

/**
 * Every hire length and price for the chosen booths, read from lib/pricing,
 * so no page can show a price that differs from /packages or the quote
 * calculator. Hours run down the rows and booths across, so it stays at most
 * four columns wide on a phone. No hooks: works in server and client pages.
 */
export default function PriceTable({
  booths = BOOTH_ORDER,
  popularHours = POPULAR_HOURS,
  note,
  caption = "Photo booth hire prices by booth and hire length",
  showIncluded = true,
}: PriceTableProps) {
  return (
    <div className="price-table-block">
      <div className="price-table-wrap">
        <table className="price-table">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">Hire length</th>
              {booths.map((booth) => (
                <th scope="col" key={booth}>
                  {BOOTH_LABELS[booth]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((hours) => {
              const popular = hours === popularHours;
              return (
                <tr key={hours} className={popular ? "is-popular" : undefined}>
                  <th scope="row">
                    {hours} hours
                    {popular && <span className="price-table__tag">Recommended</span>}
                  </th>
                  {booths.map((booth) => (
                    <td key={booth}>{formatGBP(PRICES[booth][hours])}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {note && <p className="price-table__note">{note}</p>}

      {showIncluded && (
        <ul className="price-table__included">
          <li>
            <strong>Every package:</strong> {asSentence(ALWAYS_INCLUDED)}.
          </li>
          {unlockedByHours().map(([hours, labels]) => (
            <li key={hours}>
              <strong>From {hours} hours:</strong> {asSentence(labels)}.
            </li>
          ))}
        </ul>
      )}

      <p className="pill-note text-xs price-table__fees">{NO_HIDDEN_FEES}</p>
    </div>
  );
}
