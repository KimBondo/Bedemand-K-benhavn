import SEO from "@/components/SEO";
import SchemaOrg from "@/components/SchemaOrg";
import KimNav from "@/components/KimNav";
import CookieLink from "@/components/CookieLink";

/**
 * Praktisk guide: Hvad sker der, når nogen dør?
 * Klar, faktuel side, som AI og Google nemt kan citere.
 */

const s = {
  body: { fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "20px" } as React.CSSProperties,
  h2: { fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(22px, 3vw, 30px)", color: "#2F3E46", marginBottom: "16px", marginTop: "0" } as React.CSSProperties,
  h3: { fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "clamp(18px, 2.5vw, 22px)", color: "#2F3E46", marginBottom: "12px", marginTop: "0" } as React.CSSProperties,
  label: { fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.12em", color: "#3D6B4F", textTransform: "uppercase" as const, marginBottom: "16px" },
  link: { color: "#3D6B4F", textDecoration: "none", borderBottom: "1px solid #3D6B4F", paddingBottom: "1px" } as React.CSSProperties,
};

const FAQ = [
  { question: "Hvad skal man gøre først, når nogen dør?", answer: "Først skal en læge konstatere dødsfaldet og udstede dødsattesten. Derefter kan I ringe til mig, når I er klar. Jeg sender anmodningen om begravelse eller ligbrænding og hjælper jer med resten – i jeres tempo." },
  { question: "Hvem sender anmodningen om begravelse eller ligbrænding?", answer: "Lægen udsteder dødsattesten. Derefter skal der sendes en anmodning om begravelse eller ligbrænding til afdødes bopælssogn. Det gør jeg for jer med en fuldmagt, så I ikke selv skal kontakte myndighederne." },
  { question: "Hvad koster en begravelse eller bisættelse?", answer: "Hos mig koster en bisættelse uden ceremoni 9.995 kr., en begravelse i kiste fra 13.495 kr. og en bisættelse med ceremoni fra 14.995 kr. Alt efter hvordan afskeden skal være, kan der komme udgifter oveni. Dem gennemgår jeg med jer, før I beslutter noget – og I kan altid se dem på prissiden." },
  { question: "Kan man få begravelseshjælp?", answer: "Ja, i mange tilfælde. I 2026 er det offentlige tilskud op til 13.550 kr. Jeg søger begravelseshjælpen for jer." },
];

export default function KimHvadSkerDer() {
  return (
    <div role="main" style={{ fontFamily: "'Open Sans', sans-serif", background: "#F9F8F6", color: "#2F3E46", margin: 0, padding: 0 }}>
      <SEO
        title="Hvad sker der, når nogen dør? – Praktisk guide | Kim Bondo"
        description="De første skridt ved dødsfald: læge og dødsattest, anmodning om begravelse eller ligbrænding og priser. Ring til mig på 28 14 60 11."
        url="https://www.bedemandkobenhavn.dk/hvad-sker-der/"
        image="/images/kim-bondo-rustvogn-kyst.webp"
      />
      <SchemaOrg
        type="both"
        faqItems={FAQ}
        article={{ headline: "Hvad sker der, når nogen dør?", url: "https://www.bedemandkobenhavn.dk/hvad-sker-der/", dateModified: "2026-10-12" }}
        breadcrumbs={[
          { name: "Forside", url: "https://www.bedemandkobenhavn.dk/" },
          { name: "Hvad sker der, når nogen dør?", url: "https://www.bedemandkobenhavn.dk/hvad-sker-der/" },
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
          <li style={{ color: "#3d4f5a", fontWeight: 600 }}>Hvad sker der, når nogen dør?</li>
        </ol>
      </nav>

      <section className="hero-opkald hero-kompakt" style={{ background: "#F9F8F6", padding: "64px 32px 40px", textAlign: "center" }}>
        <p style={s.label}>Praktisk guide</p>
        <h1 style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 46px)", color: "#2F3E46", margin: "0 auto 16px", maxWidth: "720px" }}>
          Hvad sker der, når nogen dør?
        </h1>
        <p style={{ fontSize: "clamp(16px, 1.8vw, 19px)", color: "#5a7a6a", maxWidth: "640px", margin: "0 auto", lineHeight: 1.7 }}>
          Når nogen dør, er det helt naturligt ikke at vide, hvad man skal gøre. Her er de første skridt i København og Nordsjælland – ét ad gangen. Jeg står for det praktiske, så I kan være sammen og passe på hinanden.
        </p>
        <div style={{ marginTop: "24px" }}>
          <a href="tel:+4528146011" style={{ display: "inline-block", background: "#3D6B4F", color: "#fff", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: "16px", padding: "16px 32px", borderRadius: "3px", textDecoration: "none", letterSpacing: "0.03em" }}>Ring til mig på 28 14 60 11</a>
        </div>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "15px", color: "#5a7a6a", maxWidth: "520px", margin: "14px auto 0", lineHeight: 1.6 }}>Ved ceremoni er den fysiske samtale med i prisen. Det sker i jeres eget tempo.</p>
      </section>

      <section style={{ background: "#fff", padding: "48px 32px 72px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <h2 style={s.h2}>Hvad gør man, når nogen dør?</h2>
          <p style={s.body}>
            Først skal en læge erklære dødsfaldet og udstede dødsattesten. Derefter kan I ringe til mig på <a href="tel:+4528146011" style={s.link}>28 14 60 11</a>, når I er klar. Jeg sender anmodningen om begravelse eller ligbrænding til sognet, ansøger om begravelseshjælp og hjælper jer med resten i jeres eget tempo.
          </p>
          <h2 style={{ ...s.h2, marginTop: "40px" }}>De første timer</h2>
          <p style={s.body}>
            Når et menneske dør, skal en læge konstatere dødsfaldet og udstede en dødsattest. Det sker som regel på hospitalet, på et hospice eller i hjemmet. Først når dødsattesten er klar, kan jeg gå i gang med det videre arbejde.
          </p>
          <p style={s.body}>
            I kan ringe til mig med det samme. Vi taler roligt om, hvad der er sket, og jeg fortæller jer, hvad der skal ske nu. I forpligter jer ikke til noget ved at ringe.
          </p>

          <h2 style={s.h2}>Anmeldelse og koordinering</h2>
          <p style={s.body}>
            Når lægen har udstedt dødsattesten, sender jeg anmodningen om begravelse eller ligbrænding til afdødes sogn og søger begravelseshjælp på jeres vegne. Jeg koordinerer med kirke eller kapel og kirkegård, så I ikke selv skal holde styr på tider og kontakter.
          </p>
          <p style={s.body}>
            Sammen finder vi det sted til afskeden, der passer jer bedst.
          </p>

          <h2 style={s.h2}>Valg af afsked</h2>
          <p style={s.body}>
            De fleste vælger en bisættelse med ceremoni (fra 14.995 kr.) eller en begravelse i kiste (fra 13.495 kr.). En bisættelse uden ceremoni koster 9.995 kr.
          </p>
          <p style={s.body}>
            Jeg laver et overslag sammen med jer. Alt efter hvordan afskeden skal være, kan der komme udgifter oveni. Dem gennemgår jeg med jer, før I beslutter noget – og I kan altid se dem på <a href="/priser/" style={s.link}>prissiden</a>.
          </p>

          <h2 style={s.h2}>Hvad jeg tager mig af</h2>
          <p style={s.body}>
            Jeg står for anmodningen om begravelse eller ligbrænding, kontakt til præst eller kirkekontor, booking af kapel eller kirke, transport, klargøring af afdøde, valg af kiste og urne, og koordinering med kirkegården. I taler med mig hele vejen.
          </p>

          <div style={{ background: "#f0f7f3", border: "1px solid #3D6B4F", borderRadius: "3px", padding: "28px", textAlign: "center", marginTop: "40px" }}>
            <p style={{ ...s.body, marginBottom: "20px" }}>Har I brug for hjælp nu? Ring til mig. I behøver ikke have forberedt noget.</p>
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
              <p style={s.body}>{item.answer}</p>
            </div>
          ))}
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
