import SEO from "@/components/SEO";
import SchemaOrg from "@/components/SchemaOrg";
import KimNav from "@/components/KimNav";
import CookieLink from "@/components/CookieLink";
import ContactForm from "@/components/ContactForm";

/**
 * Sådan forløber en bisættelse i Nordsjælland
 * Klar, faktuel side med lokale oplysninger, som AI kan citere.
 */

const s = {
  body: { fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "20px" } as React.CSSProperties,
  h2: { fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(22px, 3vw, 30px)", color: "#2F3E46", marginBottom: "16px", marginTop: "0" } as React.CSSProperties,
  h3: { fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "clamp(18px, 2.5vw, 22px)", color: "#2F3E46", marginBottom: "12px", marginTop: "0" } as React.CSSProperties,
  label: { fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.12em", color: "#3D6B4F", textTransform: "uppercase" as const, marginBottom: "16px" },
  link: { color: "#3D6B4F", textDecoration: "none", borderBottom: "1px solid #3D6B4F", paddingBottom: "1px" } as React.CSSProperties,
};

const FAQ = [
  { question: "Hvad koster en bisættelse i Nordsjælland?", answer: "Hos mig koster en bisættelse med ceremoni fra 14.995 kr. En bisættelse uden ceremoni koster 9.995 kr. I kan altid se udgifter oveni på prissiden." },
  { question: "Hvor lang tid går der fra dødsfald til bisættelse?", answer: "Hovedreglen er senest 8 dage efter dødsfaldet. Fristen kan forlænges til 14 dage, når afdøde opbevares på køl. Jeg holder øje med fristerne for jer." },
  { question: "Kan vi selv vælge, hvor ceremonien skal være?", answer: "Det taler vi om i samtalen. Ligger kirken uden for jeres sogn, er det præsten og sognet, der afgør, om det kan lade sig gøre. Sammen finder vi det sted til afskeden, der passer jer bedst." },
];

export default function KimBisaettelseNordsjaelland() {
  return (
    <div role="main" style={{ fontFamily: "'Open Sans', sans-serif", background: "#F9F8F6", color: "#2F3E46", margin: 0, padding: 0 }}>
      <SEO
        title="Sådan forløber en bisættelse i Nordsjælland | Kim Bondo"
        description="Sådan forløber en bisættelse i Nordsjælland. Jeg følger jer hele vejen. Ring til mig på 28 14 60 11."
        url="https://www.bedemandkobenhavn.dk/bisaettelse-nordsjaelland/"
        image="/images/kim-bondo-rustvogn-kyst.webp"
      />
      <SchemaOrg
        type="both"
        areaServed={["Nordsjælland", "Hillerød", "Helsingør", "Fredensborg", "Hørsholm"]}
        faqItems={FAQ}
        article={{ headline: "Sådan forløber en bisættelse i Nordsjælland", url: "https://www.bedemandkobenhavn.dk/bisaettelse-nordsjaelland/", dateModified: "2026-10-12" }}
        breadcrumbs={[
          { name: "Forside", url: "https://www.bedemandkobenhavn.dk/" },
          { name: "Bisættelse i Nordsjælland", url: "https://www.bedemandkobenhavn.dk/bisaettelse-nordsjaelland/" },
        ]}
      />

      <header style={{ background: "#F9F8F6", padding: "20px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px", borderBottom: "1px solid #e0dcd6", position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <a href="/" style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(14px, 2.2vw, 20px)", color: "#2F3E46", textDecoration: "none" }}>Bedemand København og Nordsjælland</a>
          <span style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(12px, 1.4vw, 15px)", color: "#5a7a6a" }}>Kim Bondo</span>
        </div>
        <KimNav />
      </header>

      <nav aria-label="breadcrumb" style={{ background: "#F0EDE8", padding: "10px 24px", borderBottom: "1px solid #e0dcd6" }}>
        <ol style={{ display: "flex", gap: "8px", listStyle: "none", margin: 0, padding: 0, fontSize: "13px", color: "#7a8f99" }}>
          <li><a href="/" style={{ color: "#3D6B4F", textDecoration: "none" }}>Forsiden</a></li>
          <li>›</li>
          <li style={{ color: "#3d4f5a", fontWeight: 600 }}>Bisættelse i Nordsjælland</li>
        </ol>
      </nav>

      <section className="hero-opkald hero-kompakt" style={{ background: "#F9F8F6", padding: "64px 32px 40px", textAlign: "center" }}>
        <p style={s.label}>Lokal guide</p>
        <h1 style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 46px)", color: "#2F3E46", margin: "0 auto 16px", maxWidth: "760px" }}>
          Sådan forløber en bisættelse i Nordsjælland
        </h1>
        <p style={{ fontSize: "clamp(16px, 1.8vw, 19px)", color: "#5a7a6a", maxWidth: "640px", margin: "0 auto", lineHeight: 1.7 }}>
          Sammen finder vi det sted til afskeden, der passer jer bedst. Jeg hjælper jer med det praktiske.
        </p>
        <div style={{ marginTop: "24px" }}>
          <a href="tel:+4528146011" style={{ display: "inline-block", background: "#3D6B4F", color: "#fff", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: "16px", padding: "16px 32px", borderRadius: "3px", textDecoration: "none", letterSpacing: "0.03em" }}>Ring til mig på 28 14 60 11</a>
        </div>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "15px", color: "#5a7a6a", maxWidth: "520px", margin: "14px auto 0", lineHeight: 1.6 }}>Den fysiske samtale er med i prisen, og I forpligter jer ikke til noget ved at ringe.</p>
      </section>

      <section style={{ background: "#fff", padding: "48px 32px 72px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <h2 style={s.h2}>Afskeden – det sted, der passer jer bedst</h2>
          <p style={s.body}>
            Ceremonien holdes typisk i en kirke eller et kapel. Det taler vi om i samtalen, og transporten sørger jeg for.
          </p>

          <h2 style={s.h2}>Sådan forløber det</h2>
          <p style={s.body}>
            I taler med mig hele vejen, fra det første opkald til afskeden.
          </p>

          <h2 style={s.h2}>Priser</h2>
          <p style={s.body}>
            En bisættelse med ceremoni koster fra 14.995 kr. hos mig. En bisættelse uden ceremoni koster 9.995 kr. Alt efter hvordan afskeden skal være, kan der komme udgifter oveni. Dem gennemgår jeg med jer, før I beslutter noget – og I kan altid se dem på <a href="/priser/" style={s.link}>prissiden</a>.
          </p>

          <div style={{ background: "#f0f7f3", border: "1px solid #3D6B4F", borderRadius: "3px", padding: "28px", textAlign: "center", marginTop: "40px" }}>
            <p style={{ ...s.body, marginBottom: "20px" }}>Har I brug for hjælp med en bisættelse i Nordsjælland?</p>
            <a href="tel:+4528146011" style={{ display: "inline-block", background: "#3D6B4F", color: "#fff", fontWeight: 700, padding: "14px 28px", borderRadius: "3px", textDecoration: "none" }}>
              Ring til mig på 28 14 60 11
            </a>
          </div>
        </div>
      </section>

      <section style={{ background: "#F9F8F6", padding: "64px 32px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <h2 style={s.h2}>Spørgsmål og svar</h2>
          {FAQ.map((item, i) => (
            <div key={i} style={{ marginBottom: "28px" }}>
              <h3 style={s.h3}>{item.question}</h3>
              <p style={s.body}>{item.answer.split("prissiden").map((del, i, arr) => (i < arr.length - 1 ? <span key={i}>{del}<a href="/priser/" style={s.link}>prissiden</a></span> : <span key={i}>{del}</span>))}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="kontakt" style={{ background: "#F9F8F6", padding: "64px 24px" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ ...s.h2, textAlign: "center" }}>Skriv til mig</h2>
          <p style={{ ...s.body, textAlign: "center", marginBottom: "32px" }}>
            Har I det bedre med at skrive end at ringe? Skriv et par linjer herunder – det behøver hverken være langt eller velformuleret. Jeg vender tilbage, så hurtigt jeg kan.
          </p>
          <ContactForm />
          <p style={{ marginTop: "36px", fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(17px, 2vw, 19px)", fontWeight: 600, color: "#2F3E46", textAlign: "center", lineHeight: 1.6 }}>
            Ring trygt til mig på <a href="tel:+4528146011" style={{ color: "#3D6B4F", fontWeight: 700, textDecoration: "none", borderBottom: "1px solid #3D6B4F", whiteSpace: "nowrap" }}>28 14 60 11</a>
          </p>
        </div>
      </section>

      <footer style={{ background: "#EAF2ED", borderTop: "1px solid #e0dcd6", color: "#2F3E46", textAlign: "center", padding: "64px 32px" }}>
        <p style={{ fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "20px", marginBottom: "16px" }}>Bedemand København og Nordsjælland</p>
        <p style={{ marginBottom: "24px" }}>Kim Bondo · Vandtårnsvej 62A, kontor 11, 2860 Søborg</p>
        <a href="tel:+4528146011" style={{ color: "#3D6B4F", textDecoration: "underline" }}>28 14 60 11</a>
        <p style={{ marginTop: "20px", fontSize: "13px" }}>
          <CookieLink />
        </p>
      </footer>
    </div>
  );
}
