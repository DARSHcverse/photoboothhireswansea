import Link from "next/link";

const cardStyle = {
  background: "linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01)),rgba(38,38,38,0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px rgba(0,0,0,0.3)",
};

const SWANSEA_AREAS = [
  "City centre", "SA1 Waterfront", "Swansea Marina", "Uplands", "Sketty", "Killay", "Morriston", "Llansamlet",
  "Clydach", "Gowerton", "Gorseinon", "Pontarddulais",
];

/**
 * The homepage is the location page for Swansea itself (the other areas each have their own page),
 * so this is where the city's own areas, venue needs and travel are covered.
 */
export default function SwanseaLocal() {
  return (
    <section style={{ padding: "clamp(4.75rem,8vw,7.5rem) 0" }}>
      <div className="mx-auto px-4 md:px-3" style={{ maxWidth: "1240px" }}>
        <div className="section-heading reveal">
          <span className="eyebrow">Swansea</span>
          <h2 className="section-title">Photo booth hire in every part of Swansea.</h2>
          <p style={{ fontSize: "1.04rem" }}>
            Swansea (Abertawe) is our base, so there is no travel charge anywhere in the city. An attendant brings the
            booth, sets it up before your guests arrive and packs it away at the end.
          </p>
        </div>
        <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))" }}>
          <div className="reveal p-8 rounded-[var(--radius-xl)]" style={cardStyle}>
            <h3 className="text-xl font-extrabold text-white mt-0 mb-4">Where we go in Swansea</h3>
            <ul className="bullet-list text-sm" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(7.5rem,1fr))", columnGap: "1.5rem" }}>
              {SWANSEA_AREAS.map((area) => <li key={area}>{area}</li>)}
            </ul>
            <p className="text-sm mt-4 mb-0">
              Getting married or celebrating by the coast? See{" "}
              <Link href="/photo-booth-hire-gower" className="underline">photo booth hire in Gower and Mumbles</Link>.
            </p>
          </div>
          <div className="reveal p-8 rounded-[var(--radius-xl)]" style={cardStyle}>
            <h3 className="text-xl font-extrabold text-white mt-0 mb-4">What your venue needs</h3>
            <ul className="bullet-list text-sm">
              <li>A clear, flat area of at least 3m &times; 3m, plus room for a short queue</li>
              <li>A standard plug socket nearby</li>
              <li>An indoor space, or a marquee on stable, level ground</li>
            </ul>
            <p className="text-sm mt-4 mb-0">
              Hotels, function rooms, clubs, schools, restaurants and homes can all work. Not sure about yours?{" "}
              <Link href="/quickquote" className="underline">Send us the venue with your date</Link> and we&rsquo;ll check it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
