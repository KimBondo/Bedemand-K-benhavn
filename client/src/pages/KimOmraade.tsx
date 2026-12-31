import SEO from "@/components/SEO";
import SchemaOrg from "@/components/SchemaOrg";
import KimNav from "@/components/KimNav";
import ContactForm from "@/components/ContactForm";

/**
 * Kim Bondo – Dækningsområde
 * Design: Nordic Quietism — same tokens as KimBondo.tsx
 */

const NAV = (
  <KimNav />
);

const s = {
  body: { fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "20px" },
  h2: { fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(20px, 2.5vw, 28px)", color: "#2F3E46", marginBottom: "16px", marginTop: "0" },
  h3: { fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "clamp(17px, 2vw, 22px)", color: "#2F3E46", marginBottom: "12px", marginTop: "0" },
  label: { fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.12em", color: "#3D6B4F", textTransform: "uppercase" as const, marginBottom: "16px" },
  link: { color: "#3D6B4F", textDecoration: "none", borderBottom: "1px solid #3D6B4F", paddingBottom: "1px" },
};

const KOBENHAVN = [
  "København K",
  "København N",
  "København NV",
  "København S",
  "København SV",
  "København V",
  "København Ø",
  "Frederiksberg",
  "Valby",
  "Vanløse",
  "Brønshøj",
  "Amager, Tårnby og Dragør",
  "Søborg og Gladsaxe",
  "Bagsværd",
  "Herlev",
  "Ballerup",
  "Rødovre",
  "Hvidovre",
  "Brøndby",
  "Glostrup",
  "Albertslund",
  "Vallensbæk",
  "Ishøj",
];

const NORDSJAELLAND = [
  "Hellerup og Gentofte",
  "Charlottenlund",
  "Klampenborg",
  "Lyngby og Virum",
  "Holte, Nærum, Birkerød og Vedbæk",
  "Skodsborg",
  "Rungsted og Hørsholm",
  "Kokkedal, Nivå og Humlebæk",
  "Fredensborg",
  "Espergærde og Snekkersten",
  "Helsingør",
  "Ålsgårde, Hellebæk og Hornbæk",
  "Gilleleje, Dronningmølle og Tisvildeleje",
  "Hillerød",
  "Allerød",
  "Farum og Værløse",
  "Frederikssund",
  "Helsinge, Frederiksværk og Hundested",
];

export default function KimOmraade() {
  return (
    <div role="main" style={{ fontFamily: "'Open Sans', sans-serif", background: "#F9F8F6", color: "#2F3E46", margin: 0, padding: 0 }}>
      <SEO
        title="Dækningsområde – Spirituel bedemand Kim Bondo"
        description="Spirituel bedemand – her kommer jeg. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11."
        url="https://www.bedemandkobenhavn.dk/omraade/"
        image="/images/kim-bondo-rustvogn-kyst.webp"
      />

      <SchemaOrg
        type="LocalBusiness"
        breadcrumbs={[
          { name: "Forside", url: "https://www.bedemandkobenhavn.dk/" },
          { name: "Områder", url: "https://www.bedemandkobenhavn.dk/omraade/" }
        ]}
      />
      {/* ── HEADER ── */}
      <header style={{ background: "#F9F8F6", padding: "20px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px", borderBottom: "1px solid #e0dcd6", position: "relative" }}>
<style>{`
  @media (max-width: 768px) {
    .mobile-call-btn {
      display: inline-flex !important;
      align-items: center;
      gap: 8px;
      background: #3D6B4F;
      color: #fff;
      font-family: 'Open Sans', sans-serif;
      font-weight: 700;
      font-size: 15px;
      padding: 10px 20px;
      border-radius: 3px;
      text-decoration: none;
      letter-spacing: 0.04em;
      white-space: nowrap;
    }
  }
`}</style>
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <a href="/" style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(14px, 2.2vw, 20px)", color: "#2F3E46", letterSpacing: "0.03em", lineHeight: 1.2, textDecoration: "none" }}>Bedemand København og Nordsjælland</a>
          <span style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 400, fontSize: "clamp(12px, 1.4vw, 15px)", color: "#5a7a6a", letterSpacing: "0.02em" }}>Kim Bondo – Dækningsområde</span>
        </div>
        <KimNav />
        {/* ── MOBIL RING-KNAP (kun synlig på mobil) ── */}
        <a
          href="tel:+4528146011"
          style={{
            display: "none",
          }}
          className="mobile-call-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white" style={{ flexShrink: 0 }}>
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
          Ring til mig
        </a>
      </header>

      {/* ── HERO ── */}
      <section className="hero-opkald hero-kompakt" style={{ background: "#F9F8F6", padding: "72px 32px 56px", textAlign: "center" }}>
        <p style={s.label}>Dækningsområde</p>
        <h1 style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 52px)", color: "#2F3E46", lineHeight: 1.2, maxWidth: "760px", margin: "0 auto 24px" }}>
          Spirituel bedemand – her kommer jeg
        </h1>
        <p className="hero-spirituel" style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(16px, 1.8vw, 20px)", color: "#3d5260", maxWidth: "640px", margin: "0 auto 16px", lineHeight: 1.7 }}>
          Jeg kombinerer det almindelige praktiske og juridiske arbejde med en spirituel og intuitiv tilgang til afsked og sorg.
        </p>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(16px, 1.8vw, 20px)", color: "#5a7a6a", maxWidth: "640px", margin: "0 auto 40px", lineHeight: 1.7 }}>
          Jeg hjælper familier i hele Storkøbenhavn og Nordsjælland. Bor I <a href="/sjaelland/" style={{ color: "#3D6B4F", textDecoration: "none", borderBottom: "1px solid #3D6B4F", fontWeight: 600 }}>et andet sted på Sjælland</a>, så ring alligevel, så finder vi en løsning sammen.
        </p>
        <a href="tel:+4528146011" style={{ display: "inline-block", background: "#3D6B4F", color: "#fff", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: "16px", padding: "16px 36px", borderRadius: "3px", textDecoration: "none", letterSpacing: "0.04em" }}>
          Ring til mig på 28 14 60 11
        </a>
      </section>

      {/* ── OMRÅDER ── */}
      <section style={{ background: "#fff", padding: "72px 32px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p style={s.label}>Byer og områder</p>
          <h2 style={s.h2}>Hvor arbejder jeg?</h2>
          <p style={s.body}>
            Jeg er bedemand i hele Region Hovedstaden – fra København til Nordsjælland. Jeg dækker følgende områder:
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "48px", marginTop: "40px" }}>
            <div>
              <h3 style={s.h3}>København og Storkøbenhavn</h3>
              <ul style={{ paddingLeft: "20px", margin: 0 }}>
                {KOBENHAVN.map((by) => (
                  <li key={by} style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "16px", color: "#3d4f5a", lineHeight: 1.8 }}>{by}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 style={s.h3}>Nordsjælland</h3>
              <ul style={{ paddingLeft: "20px", margin: 0 }}>
                {NORDSJAELLAND.map((by) => (
                  <li key={by} style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "16px", color: "#3d4f5a", lineHeight: 1.8 }}>{by}</li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ background: "#F9F8F6", padding: "32px", borderRadius: "3px", border: "1px solid #e0dcd6", marginTop: "48px" }}>
            <h3 style={{ ...s.h3, fontSize: "18px" }}>Ikke sikker på, om jeg dækker jeres område?</h3>
            <p style={{ ...s.body, marginBottom: "16px" }}>
              Ring til mig på <a href="tel:+4528146011" style={s.link}>28 14 60 11</a>, så finder vi en løsning sammen. Bor afdøde eller familien <a href="/sjaelland/" style={s.link}>et andet sted på Sjælland</a>, hjælper jeg gerne med hele forløbet, på samme måde og til de samme priser. Er der langt at køre, kan kørslen koste lidt mere. Alt efter hvordan afskeden skal være, kan der komme udgifter oveni. Dem gennemgår jeg med jer, før I beslutter noget – og I kan altid se dem på <a href="/priser/" style={s.link}>prissiden</a>.
            </p>
            <a href="#kontakt" style={{ display: "inline-block", background: "#3D6B4F", color: "#fff", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: "15px", padding: "12px 28px", borderRadius: "3px", textDecoration: "none" }}>
              Kontakt mig
            </a>
          </div>
        </div>
      </section>

      {/* ── OM KIM ── */}
      <section style={{ background: "#F9F8F6", padding: "72px 32px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <p style={s.label}>Om Kim Bondo</p>
          <h2 style={s.h2}>Lokal og personlig bedemand</h2>
          <p style={s.body}>
            Jeg er selvstændig bedemand og kender København og Nordsjælland godt: de lokale kirker, kapeller og kirkegårde. Det betyder, at jeg kan rådgive jer om de praktiske muligheder i jeres område og koordinere direkte med de rette instanser.
          </p>
          <p style={s.body}>
            Som selvstændig bedemand er jeg den person, I taler med fra første kontakt, helt frem til afskeden.
          </p>
          <a href="/om-kim/" style={s.link}>Læs mere om Kim Bondo</a>
        </div>
      </section>

      {/* ── BYSIDER ── */}
      <section style={{ background: "#fff", padding: "72px 32px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <p style={s.label}>Læs mere om jeres område</p>
          <h2 style={{ ...s.h2, textAlign: "center" }}>Bedemand i jeres by</h2>
          <p style={{ ...s.body, maxWidth: "580px", margin: "0 auto 40px", textAlign: "center" }}>
            Jeg har skrevet mere om, hvad jeg hjælper med i de største byer i mit område. Vælg jeres by herunder.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
            {[
              { label: "Bedemand Helsingør", href: "/helsingor/" },
              { label: "Bedemand Hørsholm", href: "/horsholm/" },
              { label: "Bedemand Gentofte", href: "/gentofte/" },
              { label: "Bedemand Lyngby", href: "/lyngby/" },
              { label: "Bedemand Hillerød", href: "/hillerod/" },
              { label: "Bedemand Fredensborg", href: "/fredensborg/" },
              { label: "Bedemand Rudersdal", href: "/rudersdal/" },
              { label: "Bedemand København", href: "/" },
              { label: "Bedemand Nordsjælland", href: "/nordsjaelland/" },
              { label: "Bedemand Frederiksberg", href: "/frederiksberg/" },
              { label: "Bedemand Amager", href: "/amager/" },
              { label: "Bedemand Østerbro", href: "/osterbro/" },
              { label: "Bedemand Nørrebro", href: "/norrebro/" },
              { label: "Bedemand Vesterbro", href: "/vesterbro/" },
              { label: "Bedemand Søborg & Gladsaxe", href: "/soborg/" },
              { label: "Bedemand Hornbæk", href: "/hornbaek/" },
              { label: "Bedemand Ålsgårde", href: "/alsgaarde/" },
              { label: "Bedemand Humlebæk", href: "/humlebaek/" },
              { label: "Bedemand Gilleleje", href: "/gilleleje/" },
              { label: "Resten af Sjælland", href: "/sjaelland/" },
            ].map((link) => (
              <a key={link.href} href={link.href} style={{ display: "inline-block", background: "#F9F8F6", color: "#2F3E46", fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "15px", padding: "16px 28px", borderRadius: "3px", textDecoration: "none", border: "1px solid #e0dcd6" }}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" style={{ background: "#F9F8F6", padding: "64px 24px" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ ...s.h2, textAlign: "center" }}>Skriv til mig</h2>
          <p style={{ ...s.body, textAlign: "center", marginBottom: "32px" }}>
            Skriv et par linjer herunder. Det må gerne være kort. Jeg vender tilbage, så hurtigt jeg kan.
          </p>
          <ContactForm />
          <p style={{ marginTop: "36px", fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(17px, 2vw, 19px)", fontWeight: 600, color: "#2F3E46", textAlign: "center", lineHeight: 1.6 }}>
            Ring til mig på <a href="tel:+4528146011" style={{ color: "#3D6B4F", fontWeight: 700, textDecoration: "none", borderBottom: "1px solid #3D6B4F", whiteSpace: "nowrap" }}>28 14 60 11</a>
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      {/* ── FOOTER ── */}
      <footer
        style={{
          background: "#EAF2ED",
          borderTop: "1px solid #e0dcd6",
          color: "#2F3E46",
          textAlign: "center",
          padding: "80px 32px",
        }}
      >
        <p
          style={{
            fontFamily: "'Lora', serif",
            fontWeight: 600,
            fontSize: "clamp(18px, 2.5vw, 26px)",
            marginBottom: "16px",
            letterSpacing: "0.02em",
          }}
        >
          Bedemand København og Nordsjælland
        </p>
        <p
          style={{
            fontFamily: "'Open Sans', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(14px, 1.6vw, 18px)",
            color: "#4a6270",
            marginBottom: "16px",
            letterSpacing: "0.03em",
          }}
        >
          Kim Bondo
        </p>
        <p
          style={{
            fontSize: "15px",
            color: "#4a6270",
            marginBottom: "32px",
            lineHeight: 1.7,
          }}
        >
          Vandtårnsvej 62A, kontor 11, 2860 Søborg
        </p>
        <a
          href="#kontakt"
          style={{
            display: "inline-block",
            background: "#3D6B4F",
            color: "#ffffff",
            fontFamily: "'Open Sans', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(15px, 1.8vw, 18px)",
            padding: "18px 40px",
            borderRadius: "3px",
            textDecoration: "none",
            letterSpacing: "0.05em",
            marginBottom: "48px",
          }}
        >
          Kontakt mig
        </a>
        <p
          style={{
            fontSize: "13px",
            color: "#4a6270",
            marginTop: "16px",
          }}
        >
          © {new Date().getFullYear()} Bedemand København ApS &nbsp;·&nbsp; Vandtårnsvej 62A, kontor 11, 2860 Søborg &nbsp;·&nbsp;{" "}
          <a
            href="tel:+4528146011"
            style={{ color: "#3D6B4F", textDecoration: "underline" }}
          >
            Tlf.: 28 14 60 11
          </a>
          {" "}&nbsp;·&nbsp;{" "}
          <a
            href="mailto:kim@bedemandkobenhavn.dk"
            style={{ color: "#3D6B4F", textDecoration: "underline" }}
          >
            kim@bedemandkobenhavn.dk
          </a>
          {" "}&nbsp;·&nbsp; CVR-nr.: 45084159
          {" "}&nbsp;·&nbsp;{" "}
          <a
            href="/min-sidste-vilje/"
            style={{ color: "#3D6B4F", textDecoration: "underline" }}
          >
            Min Sidste Vilje
          </a>
          {" "}&nbsp;·&nbsp;{" "}
          <a
            href="/persondatapolitik/"
            style={{ color: "#3D6B4F", textDecoration: "underline" }}
          >
            Persondatapolitik
          </a>
          {" "}&nbsp;·&nbsp;{" "}
          <a
            href="#cookieindstillinger"
            style={{ color: "#3D6B4F", textDecoration: "underline" }}
          >
            Cookieindstillinger
          </a>
        </p>
      </footer>
    </div>
  );
}
