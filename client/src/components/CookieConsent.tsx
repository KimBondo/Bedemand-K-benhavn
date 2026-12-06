/**
 * CookieConsent – Bedemand København
 *
 * Google Consent Mode v2: ad_storage, ad_user_data, ad_personalization og
 * analytics_storage står på "denied" som standard (se index.html).
 * Google Tag Manager indlæses IKKE, før den besøgende har trykket "Tillad cookies"
 * – så opdateres de fire til "granted", og GTM hentes. "Afvis" lader dem stå på
 * "denied", og intet fra Google indlæses.
 *
 * Valget gemmes i localStorage i 12 måneder. Herefter spørges der igen.
 * Footeren linker til #cookieindstillinger, som åbner banneret igen,
 * så samtykket kan trækkes tilbage lige så let, som det blev givet.
 */

import { useEffect, useState } from "react";

const STORAGE_KEY = "bk_cookiesamtykke";
const TWELVE_MONTHS_MS = 365 * 24 * 60 * 60 * 1000;

type Valg = "accepteret" | "afvist";

interface Gemt {
  valg: Valg;
  tid: number;
}

function laesGemt(): Gemt | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const g = JSON.parse(raw) as Gemt;
    if (g?.valg !== "accepteret" && g?.valg !== "afvist") return null;
    if (typeof g.tid !== "number" || Date.now() - g.tid > TWELVE_MONTHS_MS) return null;
    return g;
  } catch {
    return null;
  }
}

function gem(valg: Valg) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ valg, tid: Date.now() }));
  } catch {
    /* privat browsing o.l. — så spørger vi bare igen næste gang */
  }
}

const SAMTYKKE_TYPER = ["ad_storage", "ad_user_data", "ad_personalization", "analytics_storage"] as const;

/** Sender et Consent Mode-opdatering til Google ("granted" ved ja, "denied" ved nej). */
function opdaterSamtykke(valg: Valg) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  const vaerdi = valg === "accepteret" ? "granted" : "denied";
  const opdatering = Object.fromEntries(SAMTYKKE_TYPER.map((k) => [k, vaerdi]));
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", opdatering);
  } else {
    // Samme format som gtag() bruger (et arguments-lignende objekt)
    w.dataLayer = w.dataLayer || [];
    (function (..._args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    })("consent", "update", opdatering);
  }
}

/** Indlæser Google Tag Manager. Kaldes kun efter et aktivt ja. */
function indlaesGTM() {
  if (typeof window === "undefined") return;
  const w = window as unknown as { bkIndlaesGTM?: () => void };
  if (typeof w.bkIndlaesGTM === "function") w.bkIndlaesGTM();
}

/** Rydder de statistikcookies Google måtte have sat tidligere. */
function sletStatistikCookies() {
  if (typeof document === "undefined") return;
  const navne = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => n === "_ga" || n.startsWith("_ga_") || n === "_gid" || n.startsWith("_gat"));
  const vaert = window.location.hostname;
  const domaener = [vaert, "." + vaert, "." + vaert.replace(/^www\./, "")];
  for (const navn of navne) {
    for (const d of domaener) {
      document.cookie = `${navn}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
    }
    document.cookie = `${navn}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}

export default function CookieConsent() {
  // Starter altid som false, så første klient-render matcher SSR-HTML'en.
  const [synlig, setSynlig] = useState(false);

  useEffect(() => {
    // Et gemt ja håndteres allerede i index.html (samtykke + indlæsning af GTM).
    const gemt = laesGemt();
    if (!gemt) setSynlig(true);

    const aabnVedHash = () => {
      if (window.location.hash === "#cookieindstillinger") setSynlig(true);
    };
    aabnVedHash();
    window.addEventListener("hashchange", aabnVedHash);
    return () => window.removeEventListener("hashchange", aabnVedHash);
  }, []);

  // Mens banneret er fremme, får siden ekstra luft i bunden på mobil (se stylesheet nedenfor),
  // så indholdet ikke ender bag banneret. Påvirker ikke samtykket.
  useEffect(() => {
    if (!synlig) return;
    document.body.classList.add("cookie-synlig");
    return () => document.body.classList.remove("cookie-synlig");
  }, [synlig]);

  const vaelg = (valg: Valg) => {
    gem(valg);
    opdaterSamtykke(valg);
    if (valg === "accepteret") indlaesGTM();
    else sletStatistikCookies();
    setSynlig(false);
    if (window.location.hash === "#cookieindstillinger") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  if (!synlig) return null;

  const knapBase: React.CSSProperties = {
    fontFamily: "'Open Sans', sans-serif",
    fontWeight: 700,
    fontSize: "15px",
    padding: "11px 26px",
    borderRadius: "3px",
    letterSpacing: "0.04em",
    cursor: "pointer",
    whiteSpace: "nowrap",
    flex: "1 1 auto",
  };

  return (
    <div
      role="dialog"
      aria-label="Cookies"
      aria-live="polite"
      className="cookieboks"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        background: "#ffffff",
        color: "#2F3E46",
        borderTop: "1px solid #e0dcd6",
        padding: "16px 24px",
        boxShadow: "0 -4px 24px rgba(0,0,0,0.18)",
      }}
    >
      {/* Mobil: kompakt og placeret OVER den faste "Ring til Kim"-bjælke, så den altid kan trykkes på */}
      <style>{`
        @media (max-width: 768px) {
          .cookieboks { bottom: calc(56px + env(safe-area-inset-bottom)) !important; padding: 8px 12px !important; }
          .cookieboks-indhold { gap: 8px !important; }
          .cookieboks-tekst { font-size: 12px !important; line-height: 1.4 !important; flex-basis: 100% !important; }
          .cookieboks-knapper { flex-basis: 100% !important; flex-wrap: nowrap !important; gap: 8px !important; }
          .cookieboks-knapper button { flex: 1 1 0 !important; padding: 8px 8px !important; font-size: 13px !important; }
          body.cookie-synlig { padding-bottom: calc(56px + env(safe-area-inset-bottom) + 120px) !important; }
        }
      `}</style>
      <div
        className="cookieboks-indhold"
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <p
          className="cookieboks-tekst"
          style={{
            fontFamily: "'Open Sans', sans-serif",
            fontSize: "15px",
            lineHeight: 1.7,
            color: "#2F3E46",
            margin: 0,
            flex: "1 1 320px",
          }}
        >
          Jeg bruger cookies til statistik og til at måle mine annoncer.{" "}
          <a
            href="/persondatapolitik/"
            style={{ color: "#3D6B4F", textDecoration: "underline" }}
          >
            Persondatapolitik
          </a>
        </p>
        <div
          className="cookieboks-knapper"
          style={{
            display: "flex",
            gap: "12px",
            flex: "1 1 300px",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={() => vaelg("afvist")}
            style={{
              ...knapBase,
              background: "transparent",
              color: "#2F3E46",
              border: "1.5px solid #b0b8bc",
            }}
          >
            Afvis
          </button>
          <button
            type="button"
            onClick={() => vaelg("accepteret")}
            style={{
              ...knapBase,
              background: "#3D6B4F",
              color: "#ffffff",
              border: "1.5px solid #3D6B4F",
            }}
          >
            Tillad cookies
          </button>
        </div>
      </div>
    </div>
  );
}
