import SEO from "@/components/SEO";
import SchemaOrg from "@/components/SchemaOrg";
import ContactForm from "@/components/ContactForm";
import KimNav from "@/components/KimNav";
import PakkeprisBoks from "@/components/PakkeprisBoks";
import CookieLink from "@/components/CookieLink";
import KimPortraet from "@/components/KimPortraet";

const s = {
  body: { fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.75, color: "#3d4f5a", marginBottom: "20px" } as React.CSSProperties,
  h2: { fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(20px, 2.5vw, 28px)", color: "#2F3E46", marginBottom: "16px", marginTop: "0" } as React.CSSProperties,
  h3: { fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "clamp(17px, 2vw, 22px)", color: "#2F3E46", marginBottom: "12px", marginTop: "0" } as React.CSSProperties,
  label: { fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.12em", color: "#3D6B4F", textTransform: "uppercase" as const, marginBottom: "16px" },
  link: { color: "#3D6B4F", textDecoration: "none", borderBottom: "1px solid #3D6B4F", paddingBottom: "1px" } as React.CSSProperties,
};

const FAQ = [
  { question: "Hvad koster en bisættelse på Amager?", answer: "Hos mig koster en bisættelse uden ceremoni 9.995 kr., en begravelse fra 13.495 kr. og en bisættelse med ceremoni fra 14.995 kr. I kan altid se udgifter oveni på prissiden. Begravelseshjælpen søger jeg for jer og trækker fra på fakturaen." },
  { question: "Hvad gør jeg først, når nogen dør?", answer: "Er dødsfaldet sket i hjemmet, skal en læge konstatere det og udstede dødsattesten. Ring til egen læge eller til 1813 uden for lægens åbningstid. På hospital eller plejehjem sørger personalet for det. Derefter kan I ringe til mig på 28 14 60 11." },
  { question: "Kan du hente afdøde uden for normal arbejdstid?", answer: "Ja. Der kan komme et tillæg uden for almindelig arbejdstid. Beløbet og reglerne står på prissiden, og jeg gennemgår dem med jer, før I beslutter noget. Afdøde kan ofte blive, hvor hun eller han er, til næste morgen – så bortfalder tillægget." },
  { question: "Hvad koster kørslen?", answer: "Jeg regner kun den strækning, hvor afdøde er med i rustvognen, ikke min kørsel fra Søborg. Prisen og reglerne for kørslen står på prissiden." },
];

export default function KimAmager() {
  return (
    <div role="main" style={{ fontFamily: "'Open Sans', sans-serif", background: "#F9F8F6", color: "#2F3E46", margin: 0, padding: 0 }}>
      <SEO
        title="Bedemand Amager, Kastrup og Sundby – Kim Bondo"
        description="Bedemand på Amager – i Kastrup, Sundby, Tårnby og Dragør. Bisættelse uden ceremoni 9.995 kr., begravelse fra 13.495 kr. Ring til mig på 28 14 60 11."
        url="https://www.bedemandkobenhavn.dk/amager/"
        image="/images/kim-bondo-rustvogn-kyst.webp"
      />
      <SchemaOrg
        type="both"
        faqItems={FAQ}
        areaServed={["Amager", "Kastrup", "Sundby", "Tårnby", "Dragør"]}
        pageUrl="https://www.bedemandkobenhavn.dk/amager/"
        breadcrumbs={[
          { name: "Forside", url: "https://www.bedemandkobenhavn.dk/" },
          { name: "Områder", url: "https://www.bedemandkobenhavn.dk/omraade/" },
          { name: "Bedemand Amager", url: "https://www.bedemandkobenhavn.dk/amager/" },
        ]}
      />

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
          <a href="/" style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(14px, 2.2vw, 20px)", color: "#2F3E46", letterSpacing: "0.03em", lineHeight: 1.2, textDecoration: "none" }}>Bedemand Amager</a>
          <span style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 400, fontSize: "clamp(12px, 1.4vw, 15px)", color: "#5a7a6a", letterSpacing: "0.02em" }}>Kim Bondo – personlig bedemand på Amager</span>
        </div>
        <KimNav />
        <a href="tel:+4528146011" style={{ display: "none" }} className="mobile-call-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white" style={{ flexShrink: 0 }}>
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
          Ring til mig
        </a>
      </header>

      <nav aria-label="breadcrumb" style={{ background: "#F0EDE8", padding: "10px 24px", borderBottom: "1px solid #e0dcd6" }}>
        <ol style={{ display: "flex", alignItems: "center", gap: "8px", listStyle: "none", margin: 0, padding: 0, fontFamily: "'Open Sans', sans-serif", fontSize: "13px", color: "#7a8f99", flexWrap: "wrap" }}>
          <li><a href="/" style={{ color: "#3D6B4F", textDecoration: "none" }}>Forsiden</a></li>
          <li style={{ color: "#b0b8bc" }}>›</li>
          <li><a href="/omraade/" style={{ color: "#3D6B4F", textDecoration: "none" }}>Områder</a></li>
          <li style={{ color: "#b0b8bc" }}>›</li>
          <li style={{ color: "#3d4f5a", fontWeight: 600 }}>Bedemand Amager</li>
        </ol>
      </nav>

      <section className="hero-opkald" style={{ background: "#F9F8F6", padding: "64px 24px 56px", textAlign: "center" }}>
        <p style={s.label}>Bedemand på Amager</p>
        <h1 style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 52px)", color: "#2F3E46", lineHeight: 1.2, maxWidth: "800px", margin: "0 auto 24px" }}>
          Bedemand på Amager
        </h1>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "clamp(16px, 1.8vw, 20px)", color: "#5a7a6a", maxWidth: "640px", margin: "0 auto 32px", lineHeight: 1.7 }}>
          Jeg er selvstændig bedemand og hjælper familier på Amager – også i Kastrup, Sundby, Tårnby og Dragør – med en rolig og værdig afsked. Det er mig, I taler med – hele vejen.
        </p>
        <a href="tel:+4528146011" style={{ display: "inline-block", background: "#3D6B4F", color: "#fff", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: "16px", padding: "16px 32px", borderRadius: "3px", textDecoration: "none", letterSpacing: "0.03em" }}>Ring til mig på 28 14 60 11</a>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "15px", color: "#5a7a6a", maxWidth: "520px", margin: "14px auto 0", lineHeight: 1.6 }}>Den fysiske samtale er med i prisen, og I forpligter jer ikke til noget ved at ringe.</p>
        <div style={{ marginTop: "28px" }}>
          <KimPortraet />
        </div>
      </section>

      <PakkeprisBoks />

      <section style={{ background: "#fff", padding: "56px 24px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 style={s.h2}>Den første samtale</h2>
          <p style={s.body}>
            I behøver ikke have besluttet noget, før vi taler sammen – og I behøver ikke vide, hvor I skal begynde. Det finder vi ud af sammen. Vi kan tale i telefonen, jeg kan komme hjem til jer, eller I kan komme på mit kontor i Søborg. Ved begravelse og bisættelse med ceremoni er et møde hjemme hos jer eller på mit kontor med i prisen. Ved bisættelse uden ceremoni er telefonmødet med i prisen.
          </p>
          <h2 style={{ ...s.h2, marginTop: "40px" }}>Begravelse og bisættelse på Amager</h2>
          <p style={s.body}>
            Jeg står for det praktiske: anmodningen om begravelse eller ligbrænding, kontakten til kirke og kirkegård og ansøgningen om begravelseshjælp. Vil I vide, hvad der sker de første dage, kan I læse om, <a href="/hvad-sker-der/" style={s.link}>hvad der sker, når nogen dør</a>.
          </p>
          <p style={s.body}>
            I kan se alle mine priser på <a href="/priser/" style={s.link}>prissiden</a> og regne et vejledende overslag ud i <a href="/prisberegner/" style={s.link}>prisberegneren</a>.
          </p>

          <h2 style={{ ...s.h2, marginTop: "40px" }}>Kirker, kapeller og kirkegårde</h2>
          <p style={s.body}>
            Kirkegårde i området er Sundby Kirkegård, Tårnby Kirkegård og Kastrup Kirkegård. Afskeden kan holdes i en kirke, i kapelsalen på Sundby Kirkegård eller i kapellet på Kastrup Kirkegård. Sammen finder vi det sted, der passer jer bedst.
          </p>
          <h3 style={s.h3}>Kirker</h3>
          <ul style={{ margin: 0, paddingLeft: "20px", fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 1.9, color: "#3d4f5a" }}>
            <li>Allehelgens Kirke</li>
            <li>Dragør Kirke</li>
            <li>Filips Kirke</li>
            <li>Hans Tausens Kirke</li>
            <li>Højdevangskirken</li>
            <li>Kastrup Kirke</li>
            <li>Kirken i Ørestad</li>
            <li>Korsvejskirken</li>
            <li>Nathanaels Kirke</li>
            <li>Simon Peters Kirke</li>
            <li>Skelgårdskirken</li>
            <li>Solvang Kirke</li>
            <li>Store Magleby Kirke</li>
            <li>Sundby Kirke</li>
            <li>Sundkirken</li>
            <li>Tårnby Kirke</li>
          </ul>
        </div>
      </section>

      <section style={{ background: "#fff", padding: "0 24px 56px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 style={s.h2}>Spørgsmål og svar</h2>
          {FAQ.map((f) => (
            <div key={f.question} style={{ borderBottom: "1px solid #e0dcd6", padding: "16px 0" }}>
              <h3 style={{ ...s.h3, fontSize: "18px", marginBottom: "8px" }}>{f.question}</h3>
              <p style={{ ...s.body, marginBottom: 0 }}>{f.answer.split("prissiden").map((del, i, arr) => (i < arr.length - 1 ? <span key={i}>{del}<a href="/priser/" style={s.link}>prissiden</a></span> : <span key={i}>{del}</span>))}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#EEF3EF", padding: "48px 24px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 style={s.h2}>Vil I læse mere først?</h2>
          <ul style={{ margin: 0, paddingLeft: "20px", fontFamily: "'Open Sans', sans-serif", fontSize: "17px", lineHeight: 2 }}>
            <li><a href="/hvad-sker-der/" style={s.link}>Hvad sker der, når nogen dør?</a></li>
            <li><a href="/priser/" style={s.link}>Mine priser – og udgifter, der ikke går til mig</a></li>
            <li><a href="/prisberegner/" style={s.link}>Regn et overslag ud i prisberegneren</a></li>
          </ul>
          <p style={{ ...s.body, marginTop: "20px", marginBottom: 0 }}>
            Jeg hjælper også familier i nærheden: <a href="/vesterbro/" style={s.link}>Vesterbro</a>, <a href="/frederiksberg/" style={s.link}>Frederiksberg</a> og <a href="/osterbro/" style={s.link}>Østerbro</a>.
          </p>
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

      <footer style={{ background: "#EAF2ED", borderTop: "1px solid #e0dcd6", color: "#2F3E46", textAlign: "center", padding: "80px 32px" }}>
        <p style={{ fontFamily: "'Lora', serif", fontWeight: 600, fontSize: "clamp(18px, 2.5vw, 26px)", marginBottom: "12px" }}>Bedemand på Amager – Kim Bondo</p>
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "16px", color: "#3D6B4F", marginBottom: "32px" }}>Ring til mig på 28 14 60 11.</p>
        <a href="#kontakt" style={{ display: "inline-block", background: "#3D6B4F", color: "#fff", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: "16px", padding: "16px 36px", borderRadius: "3px", textDecoration: "none" }}>Kontakt mig</a>
        <p style={{ fontSize: "13px", color: "#4a6270", marginTop: "40px" }}>
          © {new Date().getFullYear()} Bedemand København ApS · Vandtårnsvej 62A, kontor 11, 2860 Søborg · Tlf.: 28 14 60 11 · kim@bedemandkobenhavn.dk · CVR-nr.: 45084159
          {" "}·{" "}<CookieLink />
        </p>
      </footer>
    </div>
  );
}
