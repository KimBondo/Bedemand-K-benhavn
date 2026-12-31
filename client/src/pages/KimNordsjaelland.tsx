import SEO from "@/components/SEO";
import SchemaOrg from "@/components/SchemaOrg";
import ContactForm from "@/components/ContactForm";
import KimNav from "@/components/KimNav";
import PakkeprisBoks from "@/components/PakkeprisBoks";
import KimPortraet from "@/components/KimPortraet";
import Anmeldelser from "@/components/Anmeldelser";

/**
 * Kim Bondo – Bedemand Nordsjælland (lokal SEO-landingsside)
 */

const NAV = (
  <KimNav />
);

const s = {
  body: { fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "20px" } as React.CSSProperties,
  h2: { fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(20px, 2.5vw, 28px)", color: "#2F3E46", marginBottom: "16px", marginTop: "0" } as React.CSSProperties,
  h3: { fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "clamp(17px, 2vw, 22px)", color: "#2F3E46", marginBottom: "12px", marginTop: "0" } as React.CSSProperties,
  label: { fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.12em", color: "#3D6B4F", textTransform: "uppercase" as const, marginBottom: "16px" },
  link: { color: "#3D6B4F", textDecoration: "none", borderBottom: "1px solid #3D6B4F", paddingBottom: "1px" } as React.CSSProperties,
};

const FAQ = [
  { question: "Hvem er bedemand i Nordsjælland?", answer: "Jeg hedder Kim Bondo og er selvstændig bedemand. Jeg dækker hele Nordsjælland, København og Storkøbenhavn. Ring til mig på 28 14 60 11." },
  { question: "Hvad koster en begravelse i Nordsjælland?", answer: "En bisættelse uden ceremoni koster 9.995 kr., en begravelse i kiste fra 13.495 kr. og en bisættelse med ceremoni fra 14.995 kr. Oveni kommer gravsted og eventuel kapelleje, som kommunen eller kirkegården fastsætter. Taksterne er forskellige fra sted til sted. Jeg finder dem, der gælder for jer." },
  { question: "Hvilke kommuner dækker du?", answer: "Gentofte, Lyngby-Taarbæk, Rudersdal, Furesø, Allerød, Hørsholm, Fredensborg, Helsingør, Gribskov, Hillerød, Frederikssund og Halsnæs, og hele København. Bor I lige uden for, så ring alligevel; så finder vi en løsning." },
  { question: "Hvad er begravelseshjælp, og kan jeg søge den?", answer: "Begravelseshjælp er et tilskud fra Udbetaling Danmark. Jeg søger den for jer, og beløbet modregnes direkte på fakturaen, så I ikke skal lægge ud." },
];

export default function KimNordsjaelland() {
  return (
    <div role="main" style={{ fontFamily: "'Open Sans', sans-serif", background: "#F9F8F6", color: "#2F3E46", margin: 0, padding: 0 }}>
      <SEO
        title="Spirituel bedemand Nordsjælland – Kim Bondo"
        description="Spirituel bedemand i Nordsjælland. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11."
        url="https://www.bedemandkobenhavn.dk/nordsjaelland/"
        image="/images/kim-bondo-rustvogn-kyst.webp"
      />
      <SchemaOrg
        type="both"
        areaServed={["Nordsjælland"]}
        pageUrl="https://www.bedemandkobenhavn.dk/nordsjaelland/"
        faqItems={FAQ}
        breadcrumbs={[
          { name: "Forside", url: "https://www.bedemandkobenhavn.dk/" },
          { name: "Områder", url: "https://www.bedemandkobenhavn.dk/omraade/" },
          { name: "Bedemand Nordsjælland", url: "https://www.bedemandkobenhavn.dk/nordsjaelland/" },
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
          <a href="/" style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(14px, 2.2vw, 20px)", color: "#2F3E46", letterSpacing: "0.03em", lineHeight: 1.2, textDecoration: "none" }}>Bedemand Nordsjælland</a>
          <span style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 400, fontSize: "clamp(12px, 1.4vw, 15px)", color: "#5a7a6a", letterSpacing: "0.02em" }}>Kim Bondo – personlig bedemand i hele Nordsjælland</span>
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
      {/* ── BRØDKRUMMESTI ── */}
      <nav aria-label="breadcrumb" style={{ background: "#F0EDE8", padding: "10px 24px", borderBottom: "1px solid #e0dcd6" }}>
        <ol style={{ display: "flex", alignItems: "center", gap: "8px", listStyle: "none", margin: 0, padding: 0, fontFamily: "'Open Sans', sans-serif", fontSize: "13px", color: "#7a8f99", flexWrap: "wrap" }}>
          <li>
            <a href="/" style={{ color: "#3D6B4F", textDecoration: "none" }}>Forsiden</a>
          </li>
          <li style={{ color: "#b0b8bc" }}>›</li>
          <li>
            <a href="/omraade/" style={{ color: "#3D6B4F", textDecoration: "none" }}>Områder</a>
          </li>
          <li style={{ color: "#b0b8bc" }}>›</li>
          <li style={{ color: "#3d4f5a", fontWeight: 600 }}>
            Bedemand Nordsjælland
          </li>
        </ol>
      </nav>


      {/* ── HERO ── */}
      <section className="hero-opkald hero-lokal" style={{ background: "#F9F8F6", padding: "72px 32px 56px", textAlign: "center" }}>
        <p style={s.label}>Bedemand i Nordsjælland</p>
        <h1 style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 52px)", color: "#2F3E46", lineHeight: 1.2, maxWidth: "800px", margin: "0 auto 24px" }}>
          Spirituel bedemand i Nordsjælland
        </h1>
        <p className="hero-spirituel" style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(16px, 1.8vw, 20px)", color: "#3d5260", maxWidth: "640px", margin: "0 auto 16px", lineHeight: 1.7 }}>
          Jeg kombinerer det almindelige praktiske og juridiske arbejde med en spirituel og intuitiv tilgang til afsked og sorg.
        </p>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(16px, 1.8vw, 20px)", color: "#5a7a6a", maxWidth: "660px", margin: "0 auto 16px", lineHeight: 1.7 }}>
          Jeg er selvstændig bedemand og tager mig af begravelser og bisættelser i hele Nordsjælland. Jeg kører selv ud, også om aftenen og i weekenden.
        </p>
        <div className="hero-knapper" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px", marginBottom: "24px" }}>
          <a href="tel:+4528146011" style={{ display: "inline-block", background: "#3D6B4F", color: "#fff", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: "16px", padding: "16px 36px", borderRadius: "3px", textDecoration: "none", letterSpacing: "0.04em" }}>Ring til mig på 28 14 60 11</a>
          <a className="se-priser-mobil" href="/priser/" style={{ display: "inline-block", background: "transparent", color: "#2F3E46", fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "16px", padding: "16px 36px", borderRadius: "3px", textDecoration: "none", letterSpacing: "0.04em", border: "1.5px solid #b0b8bc" }}>Se priser</a>
        </div>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(15px, 1.7vw, 18px)", color: "#3d5260", maxWidth: "660px", margin: "0 auto 32px", lineHeight: 1.7 }}>
          <a href="/priser/" style={{ color: "#3D6B4F", fontWeight: 600, textDecoration: "none", borderBottom: "1px solid #3D6B4F" }}>Begravelse fra 13.495 kr. · Bisættelse med ceremoni fra 14.995 kr.</a>
        </p>
        <div style={{ marginTop: "28px" }}>
          <KimPortraet />
        </div>
      </section>

      {/* ── DERFOR RINGER FAMILIER TIL MIG ── */}
      <section style={{ background: "#fff", padding: "56px 32px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <h2 style={s.h2}>Derfor ringer familier til mig</h2>
          <ul style={{ margin: 0, paddingLeft: "20px", listStyle: "disc" }}>
            <li style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "10px" }}>Jeg tager selv telefonen, og I taler med mig fra første opkald.</li>
            <li style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "10px" }}>Jeg er selv til stede ved højtideligheden.</li>
            <li style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "10px" }}>Begravelseshjælpen søger jeg for jer, og den trækkes fra på fakturaen.</li>
            <li style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "10px" }}>Mine priser står på <a href="/priser/" style={s.link}>prissiden</a>, før I ringer.</li>
          </ul>
        </div>
      </section>

      {/* ── DET SKRIVER FAMILIERNE (ordrette Google-anmeldelser) ── */}
      <div style={{ paddingTop: "40px", background: "#F9F8F6" }}>
        <Anmeldelser titel="Det skriver familierne" />
      </div>

      {/* ── PRISER ── */}
      <section style={{ background: "#fff", padding: "56px 32px 8px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <p style={s.label}>Mine priser</p>
          <h2 style={s.h2}>Hvad koster en begravelse i Nordsjælland?</h2>
          <p style={{ ...s.body, marginBottom: 0 }}>
            Mine priser er de samme og står tydeligt på <a href="/priser/" style={s.link}>prissiden</a>, uanset om I bor i Helsingør, Hillerød eller Hundested. Dertil kommer udgifter til gravsted, blomster og kapelleje. <a href="/hvad-koster-en-begravelse/" style={s.link}>Læs mere om, hvad der påvirker prisen</a>.
          </p>
        </div>
      </section>

      <PakkeprisBoks />

      {/* ── OM KIM I NORDSJÆLLAND ── */}
      <section style={{ background: "#fff", padding: "72px 32px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <h2 style={s.h2}>Bedemand i Nordsjælland</h2>
          <p style={s.body}>
            Nordsjælland er ikke en kommune, men egnen nord for København mellem Isefjorden og Øresund. I praksis dækker jeg Gentofte, Lyngby-Taarbæk, Rudersdal, Furesø, Allerød, Hørsholm, Fredensborg, Helsingør, Gribskov, Hillerød, Frederikssund og Halsnæs. Kirkeligt hører hele området under Helsingør Stift. Transporten sørger jeg for.
          </p>
          <h3 style={{ ...s.h3, marginTop: "36px" }}>Kirkegårde og kapeller i Nordsjælland</h3>
          <p style={s.body}>
            I Hillerød har Skansekirkegården på Skansevej et kapel med plads til 150, og inde i byen ligger Nyhuse Kapel.
          </p>
          <p style={s.body}>
            I Gentofte er Mariebjerg Kirkegård optaget i Kulturkanonen, og de to kapeller dér tager henholdsvis 150 og 50 personer. Kapellet på Helsingør Kirkegård har 165 pladser, og i Hørsholm ligger kapellet fra 1929, som kan benyttes af alle uanset tro. Jeg kender rummene og ved, hvor mange der kan være.
          </p>
          <h3 style={{ ...s.h3, marginTop: "36px" }}>Bedemand på Nordkysten</h3>
          <p style={s.body}>
            Jeg tager mig også af begravelser og bisættelser langs Nordkysten, i Hornbæk, Dronningmølle, Gilleleje og Tisvildeleje.
          </p>
          <a href="/om-kim/" style={s.link}>Læs mere om Kim Bondo</a>
        </div>
      </section>

      {/* ── BYER ── */}
      <section style={{ background: "#F9F8F6", padding: "72px 32px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p style={s.label}>Dækningsområde</p>
          <h2 style={s.h2}>Jeg dækker følgende områder i Nordsjælland</h2>
          <p style={s.body}>
            Det gælder alle byer og kommuner i Nordsjælland, herunder:
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px", marginTop: "8px" }}>
            {[
              { by: "Helsingør", href: "/helsingor/" },
              { by: "Hornbæk", href: "/hornbaek/" },
              { by: "Ålsgårde", href: "/alsgaarde/" },
              { by: "Humlebæk", href: "/humlebaek/" },
              { by: "Hørsholm", href: "/horsholm/" },
              { by: "Hillerød", href: "/hillerod/" },
              { by: "Lyngby", href: "/lyngby/" },
              { by: "Fredensborg", href: "/fredensborg/" },
              { by: "Allerød", href: null },
              { by: "Birkerød", href: "/rudersdal/" },
              { by: "Gentofte", href: "/gentofte/" },
              { by: "Farum", href: null },
              { by: "Frederikssund", href: null },
              { by: "Hundested", href: null },
              { by: "Gilleleje", href: "/gilleleje/" },
              { by: "Tisvildeleje", href: null },
            ].map((item) => (
              <div key={item.by} style={{ background: "#fff", padding: "16px 20px", borderRadius: "3px", border: "1px solid #e0dcd6" }}>
                {item.href ? (
                  <a href={item.href} style={{ ...s.link, fontSize: "15px", fontWeight: 600 }}>{item.by}</a>
                ) : (
                  <span style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "15px", color: "#2F3E46" }}>{item.by}</span>
                )}
              </div>
            ))}
          </div>
          <p style={{ ...s.body, fontSize: "14px", color: "#7a8f99", marginTop: "20px" }}>
            Bor I et andet sted? <a href="/omraade/" style={s.link}>Se hele mit dækningsområde</a>
          </p>
        </div>
      </section>

      {/* ── YDELSER ── */}
      <section style={{ background: "#fff", padding: "72px 32px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p style={s.label}>Mine ydelser</p>
          <h2 style={s.h2}>Det tager jeg mig af i Nordsjælland</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {[
              { title: "Bisættelse", desc: "Ceremoni i kirke eller kapel.", href: "/bisaettelse/" },
              { title: "Begravelse", desc: "Kiste i jorden på en kirkegård. Jeg koordinerer med kirkegårdskontor, kordegn og præst.", href: "/begravelse/" },
              { title: "Bisættelse uden ceremoni", desc: "En afsked uden kirkelig eller borgerlig ceremoni. Den enkleste afsked. Prisen er 9.995 kr.", href: "/afsked-uden-ceremoni/" },
              { title: "Kirkelig afsked", desc: "Ceremoni med præst, salmer og jordpåkastelse.", href: "/kirkelig-afsked/" },
              { title: "Borgerlig afsked", desc: "Ceremoni uden religiøse ritualer. Flere af kapellerne kan bruges uanset tro.", href: "/borgerlig-afsked/" },
              { title: "Askespredning", desc: "Spredning af asken over åbent hav. Fra Nordsjælland er der kort vej til Øresund og Kattegat.", href: "/askespredning/" },
            ].map((item) => (
              <div key={item.title} style={{ background: "#F9F8F6", padding: "28px 24px", borderRadius: "3px", border: "1px solid #e0dcd6" }}>
                <h3 style={{ ...s.h3, fontSize: "18px", marginBottom: "10px" }}>{item.title}</h3>
                <p style={{ ...s.body, fontSize: "15px", marginBottom: "16px" }}>{item.desc}</p>
                <a href={item.href} style={s.link}>Læs mere</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: "#fff", padding: "72px 32px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <p style={s.label}>Spørgsmål og svar</p>
          <h2 style={s.h2}>Spørgsmål om bedemand i Nordsjælland</h2>
          {FAQ.map((faq, i) => (
            <div key={i} style={{ borderBottom: "1px solid #e0dcd6", paddingBottom: "28px", marginBottom: "28px" }}>
              <h3 style={{ ...s.h3, fontSize: "18px", marginBottom: "10px" }}>{faq.question}</h3>
              <p style={{ ...s.body, marginBottom: 0 }}>{faq.answer}</p>
            </div>
          ))}
          <a href="/faq/" style={s.link}>Se alle spørgsmål og svar</a>
        </div>
      </section>

      {/* ── SE OGSÅ ── */}
      <section style={{ background: "#F9F8F6", padding: "56px 32px", textAlign: "center" }}>
        <p style={s.label}>Se også</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px", maxWidth: "760px", margin: "0 auto" }}>
          {[
            { label: "Bedemand Helsingør", href: "/helsingor/" },
            { label: "Bedemand Hillerød", href: "/hillerod/" },
            { label: "Bedemand Hørsholm", href: "/horsholm/" },
            { label: "Bedemand Lyngby", href: "/lyngby/" },
            { label: "Bedemand Gentofte", href: "/gentofte/" },
            { label: "Bedemand Fredensborg", href: "/fredensborg/" },
            { label: "Bedemand Rudersdal", href: "/rudersdal/" },
            { label: "Bedemand København", href: "/" },
            { label: "Dækningsområde", href: "/omraade/" },
          ].map((link) => (
            <a key={link.href} href={link.href} style={{ display: "inline-block", background: "#fff", color: "#2F3E46", fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "15px", padding: "14px 28px", borderRadius: "3px", textDecoration: "none", border: "1px solid #e0dcd6" }}>{link.label}</a>
          ))}
        </div>
      </section>

      {/* ── KONTAKT ── */}
      <section id="kontakt" style={{ background: "#fff", padding: "80px 32px" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <p style={{ ...s.label, textAlign: "center" }}>Skriv til mig</p>
          <h2 style={{ ...s.h2, textAlign: "center", marginBottom: "12px" }}>Skriv til mig</h2>
          <p style={{ ...s.body, textAlign: "center", maxWidth: "480px", margin: "0 auto 40px" }}>
            Skriv et par linjer, også selvom I ikke ved, hvad I skal spørge om. Jeg vender tilbage, så hurtigt jeg kan.
          </p>
          <ContactForm />
          <p style={{ marginTop: "24px", fontFamily: "'Open Sans', sans-serif", fontSize: "14px", color: "#3D6B4F", textAlign: "center" }}>
            eller ring direkte på <a href="tel:+4528146011" style={{ color: "#3D6B4F", textDecoration: "none", fontWeight: 600 }}>28 14 60 11</a>
          </p>
        </div>
      </section>

      {/* ── DEL PÅ FACEBOOK ── */}
      <section style={{ background: "#fff", padding: "40px 32px", textAlign: "center", borderTop: "1px solid #e0dcd6" }}>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "15px", color: "#5a7a6a", marginBottom: "16px" }}>
          Kender I nogen i Nordsjælland, der kan have brug for en bedemand? Del denne side.
        </p>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://www.bedemandkobenhavn.dk/nordsjaelland")}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "#1877F2",
            color: "#fff",
            fontFamily: "'Open Sans', sans-serif",
            fontWeight: 700,
            fontSize: "15px",
            padding: "12px 28px",
            borderRadius: "3px",
            textDecoration: "none",
            letterSpacing: "0.03em",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          Del på Facebook
        </a>
      </section>



      {/* ── FOOTER ── */}
      <footer style={{ background: "#EAF2ED", borderTop: "1px solid #e0dcd6", color: "#2F3E46", textAlign: "center", padding: "80px 32px" }}>
        <p style={{ fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "clamp(18px, 2.5vw, 26px)", marginBottom: "16px", letterSpacing: "0.02em" }}>
          Bedemand København og Nordsjælland
        </p>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 400, fontSize: "clamp(14px, 1.6vw, 18px)", color: "#4a6270", marginBottom: "16px", letterSpacing: "0.03em" }}>
          Kim Bondo
        </p>
        <p style={{ fontSize: "15px", color: "#4a6270", marginBottom: "32px", lineHeight: 1.7 }}>
          Vandtårnsvej 62A, kontor 11, 2860 Søborg
        </p>
        <a href="#kontakt" style={{ display: "inline-block", background: "#3D6B4F", color: "#ffffff", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: "clamp(15px, 1.8vw, 18px)", padding: "18px 40px", borderRadius: "3px", textDecoration: "none", letterSpacing: "0.05em" }}>
          Kontakt mig
        </a>
        <p style={{ marginTop: "48px", fontFamily: "'Open Sans', sans-serif", fontSize: "13px", color: "#4a6270" }}>
          © {new Date().getFullYear()} Bedemand København ApS &nbsp;·&nbsp; Vandtårnsvej 62A, kontor 11, 2860 Søborg &nbsp;·&nbsp;{" "}
          <a href="tel:+4528146011" style={{ color: "#3D6B4F", textDecoration: "underline" }}>Tlf.: 28 14 60 11</a>
          {" "}&nbsp;·&nbsp;{" "}
          <a href="mailto:kim@bedemandkobenhavn.dk" style={{ color: "#3D6B4F", textDecoration: "underline" }}>kim@bedemandkobenhavn.dk</a>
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
