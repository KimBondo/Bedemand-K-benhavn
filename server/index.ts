import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import { pathToFileURL } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// NOTE: esbuild bundles server/index.ts into dist/index.js, so __dirname resolves
// to the directory where node is invoked from (typically the project root), NOT dist/.
// We use import.meta.url to get the actual location of the bundled file at runtime.
const DIST_DIR = path.dirname(fileURLToPath(import.meta.url));

const BASE_URL = "https://www.bedemandkobenhavn.dk";
const DEFAULT_IMAGE = `${BASE_URL}/manus-storage/kim-beach-solo_609d5ab7.png`;

// Per-route meta-data table — title + description injected into raw HTML before React loads
const ROUTE_META: Record<string, { title: string; description: string; image?: string }> = {
  "/": {
    title: "Spirituel bedemand Kim Bondo",
    description: "Spirituel bedemand Kim Bondo. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/priser": {
    title: "Bedemand priser 2026 – Kim Bondo, København",
    description: "Priser: bisættelse uden ceremoni 9.995 kr., begravelse fra 13.495 kr. og bisættelse med ceremoni fra 14.995 kr. Ring til mig på 28 14 60 11.",
  },
  "/afskeder": {
    title: "Typer af afskeder – Bedemand Kim Bondo",
    description: "Kirkelig, borgerlig eller stille afsked i København. Jeg tilrettelægger begravelse og bisættelse efter jeres ønsker. Ring til mig på 28 14 60 11.",
  },
  "/bisaettelse": {
    title: "Bisættelse i København – Bedemand Kim Bondo fra 14.995 kr.",
    description: "Personlig hjælp til bisættelse i København og Nordsjælland. Jeg hjælper med det praktiske. Ring til mig på 28 14 60 11.",
  },
  "/begravelse": {
    title: "Begravelse i København – Bedemand Kim Bondo fra 13.495 kr.",
    description: "Personlig hjælp til begravelse i København og Nordsjælland. Jeg koordinerer kiste og kirkegård. Ring til mig på 28 14 60 11.",
  },
  "/afsked-uden-ceremoni": {
    title: "Bisættelse uden ceremoni – Bedemand Kim Bondo, 9.995 kr.",
    description: "Enkel bisættelse uden ceremoni i København. Urnenedsættelse eller askespredning uden kirke. 9.995 kr. Ring til mig på 28 14 60 11.",
  },
  "/askespredning": {
    title: "Askespredning: regler, pris og forløb – Kim Bondo",
    description: "Askespredning over åbent hav er tilladt, hvis afdøde skriftligt har ønsket det. Se regler, pris og forløb. Ring til mig på 28 14 60 11.",
  },
  "/kirkelig-afsked": {
    title: "Kirkelig afsked – Bedemand Kim Bondo",
    description: "Kirkelig begravelse eller bisættelse med præst i København. Jeg koordinerer kirke, kordegn og hele forløbet. Ring til mig på 28 14 60 11.",
  },
  "/borgerlig-afsked": {
    title: "Borgerlig afsked – Bedemand Kim Bondo",
    description: "Borgerlig begravelse eller bisættelse uden kirke i København. Jeg hjælper med det praktiske. Ring til mig på 28 14 60 11.",
  },
  "/mindeord": {
    title: "Mindeord og tale ved begravelse – skabelon og eksempel",
    description: "Sådan skriver I mindeord og en tale til en begravelse eller bisættelse. En enkel skabelon, et eksempel og gode råd. Ring til mig på 28 14 60 11.",
  },
  "/huskeliste": {
    title: "Huskeliste ved dødsfald – Bedemand Kim Bondo",
    description: "Hvad skal I gøre, når en nærtstående dør? En huskeliste trin for trin – og hvad jeg hjælper med. Ring til mig på 28 14 60 11.",
  },
  "/begravelseshjaelp": {
    title: "Begravelseshjælp 2026: beløb og ansøgning – Kim Bondo",
    description: "Begravelseshjælp 2026 er op til 13.550 kr. Se, hvem der kan få den, og hvordan formuen tæller. Jeg søger den for jer. Ring til mig på 28 14 60 11.",
  },
  "/omraade": {
    title: "Dækningsområde – Spirituel bedemand Kim Bondo",
    description: "Spirituel bedemand – her kommer jeg. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/hvad-koster-en-begravelse": {
    title: "Hvad koster en bisættelse og begravelse i 2026? – Kim Bondo",
    description: "Begravelse fra 13.495 kr., bisættelse med ceremoni fra 14.995 kr. og uden ceremoni 9.995 kr. Se, hvad der kommer oveni. Ring til mig på 28 14 60 11.",
  },
  "/helsingor": {
    title: "Spirituel bedemand Helsingør – Kim Bondo",
    description: "Spirituel bedemand i Helsingør. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/horsholm": {
    title: "Spirituel bedemand Hørsholm – Kim Bondo",
    description: "Spirituel bedemand i Hørsholm. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/gentofte": {
    title: "Spirituel bedemand Gentofte – Kim Bondo",
    description: "Spirituel bedemand i Gentofte. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/lyngby": {
    title: "Spirituel bedemand Lyngby – Kim Bondo",
    description: "Spirituel bedemand i Lyngby. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/hillerod": {
    title: "Spirituel bedemand Hillerød – Kim Bondo",
    description: "Spirituel bedemand i Hillerød. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/faq": {
    title: "Ofte stillede spørgsmål – Bedemand Kim Bondo",
    description: "Svar på de spørgsmål, jeg oftest får, om begravelse, bisættelse, priser og begravelseshjælp. Ring til mig på 28 14 60 11.",
  },
  "/nordsjaelland": {
    title: "Spirituel bedemand Nordsjælland – Kim Bondo",
    description: "Spirituel bedemand i Nordsjælland. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/frederiksberg": {
    title: "Spirituel bedemand Frederiksberg – Kim Bondo",
    description: "Spirituel bedemand på Frederiksberg. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/amager": {
    title: "Spirituel bedemand Amager – Kim Bondo",
    description: "Spirituel bedemand på Amager. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/sjaelland": {
    title: "Spirituel bedemand Sjælland – Kim Bondo",
    description: "Spirituel bedemand på Sjælland. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/soborg": {
    title: "Spirituel bedemand Søborg – Kim Bondo",
    description: "Spirituel bedemand i Søborg. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/osterbro": {
    title: "Spirituel bedemand Østerbro – Kim Bondo",
    description: "Spirituel bedemand på Østerbro. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/norrebro": {
    title: "Spirituel bedemand Nørrebro – Kim Bondo",
    description: "Spirituel bedemand på Nørrebro. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/vesterbro": {
    title: "Spirituel bedemand Vesterbro – Kim Bondo",
    description: "Spirituel bedemand på Vesterbro. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/produkter": {
    title: "Kister og urner til begravelse og bisættelse – Kim Bondo",
    description: "Kister til begravelse og bisættelse fra 5.500 kr. og urner fra 950 kr. Trækister, papkiste og bæredygtige modeller. Ring til mig på 28 14 60 11.",
  },
  "/om-kim": {
    title: "Om Kim Bondo – spirituel bedemand",
    description: "Mød Kim Bondo, spirituel bedemand med base i Søborg. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg.",
  },
  "/fredensborg": {
    title: "Spirituel bedemand Fredensborg – Kim Bondo",
    description: "Spirituel bedemand i Fredensborg. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/rudersdal": {
    title: "Spirituel bedemand Rudersdal – Kim Bondo",
    description: "Spirituel bedemand i Rudersdal. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/min-sidste-vilje": {
    title: "Min Sidste Vilje – skema og ønsker til egen begravelse",
    description: "Skriv jeres ønsker til afskeden ned. Hent skemaet Min Sidste Vilje, eller få hjælp ved et hjemmebesøg uden beregning. Ring til mig på 28 14 60 11.",
  },
  "/hornbaek": {
    title: "Spirituel bedemand Hornbæk – Kim Bondo",
    description: "Spirituel bedemand i Hornbæk. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/gilleleje": {
    title: "Spirituel bedemand Gilleleje – Kim Bondo",
    description: "Spirituel bedemand i Gilleleje. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/alsgaarde": {
    title: "Spirituel bedemand Ålsgårde – Kim Bondo",
    description: "Spirituel bedemand i Ålsgårde. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/humlebaek": {
    title: "Spirituel bedemand Humlebæk – Kim Bondo",
    description: "Spirituel bedemand i Humlebæk. Jeg kombinerer det praktiske og juridiske arbejde med en spirituel tilgang til afsked og sorg. Ring på 28 14 60 11.",
  },
  "/prisberegner": {
    title: "Prisberegner – Bedemand Kim Bondo",
    description: "Få et vejledende overslag på begravelse eller bisættelse ud fra mine priser. Ring til mig på 28 14 60 11.",
  },
  "/persondatapolitik": {
    title: "Persondatapolitik – Bedemand Kim Bondo",
    description: "Sådan behandler Bedemand København ApS jeres personoplysninger: kontaktformular, kundeforhold, cookies, opbevaring og jeres rettigheder efter GDPR.",
  },
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function injectMetaTags(html: string, pathname: string): string {
  const meta = ROUTE_META[pathname];
  if (!meta) return html;

  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const image = escapeHtml(meta.image ?? DEFAULT_IMAGE);
  const url = escapeHtml(`${BASE_URL}${pathname}`);

  const metaBlock = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
  ].join("\n    ");

  // Replace the placeholder <title> tag and inject full meta block
  return html
    .replace(/<title>[^<]*<\/title>/, metaBlock)
    .replace(/<meta name="description"[^>]*>/g, "") // remove duplicate description
    .replace(/<link rel="canonical"[^>]*>/g, "");   // remove duplicate canonical
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Load SSR render function (only in production)
  let ssrRender: ((url: string) => string) | null = null;
  if (process.env.NODE_ENV === "production") {
    try {
      // dist/index.js has __dirname = dist/, so SSR bundle is at dist/server/entry-server.js
      const ssrPath = path.resolve(DIST_DIR, "server", "entry-server.js");
      if (fs.existsSync(ssrPath)) {
        const ssrModule = await import(pathToFileURL(ssrPath).href);
        ssrRender = ssrModule.render;
        console.log("SSR render function loaded successfully");
      } else {
        console.warn("SSR bundle not found at", ssrPath, "— falling back to CSR");
      }
    } catch (e) {
      console.warn("Failed to load SSR bundle:", e, "— falling back to CSR");
    }
  }

  // Security headers
  app.use((_req, res, next) => {
    // HSTS — tell browsers to always use HTTPS for 1 year
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    res.setHeader(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://eu.umami.is https://files.manuscdn.com",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: https://www.bedemandkobenhavn.dk https://*.manus.space https://*.manuscdn.com",
        "connect-src 'self' https://eu.umami.is https://api.web3forms.com",
        "frame-ancestors 'self' https://*.manus.space https://*.manus.computer",
      ].join("; ")
    );
    next();
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  // index: false prevents express.static from serving index.html directly for "/"
  // which would bypass our SSR handler (app.get("*")) that injects rendered React HTML.
  app.use(express.static(staticPath, { index: false }));

  // Handle client-side routing — inject per-route meta tags into index.html
  app.get("*", (req, res) => {
    const indexPath = path.join(staticPath, "index.html");
    fs.readFile(indexPath, "utf-8", (err, template) => {
      if (err) {
        res.status(500).send("Server error");
        return;
      }
      const pathname = req.path;

      let html = template;

      // SSR: render React to string and inject into <div id="root">
      if (ssrRender) {
        try {
          const appHtml = ssrRender(pathname);
          html = template.replace(
            '<div id="root"></div>',
            `<div id="root">${appHtml}</div>`
          );
        } catch (e) {
          console.error("SSR render error for", pathname, ":", e);
          // Fall back to CSR on SSR error
          html = template;
        }
      }

      const injected = injectMetaTags(html, pathname);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      // Return 404 for unknown routes; known routes are those defined in ROUTE_META
      const isKnownRoute = pathname === "/" || pathname in ROUTE_META;
      if (isKnownRoute) {
        res.send(injected);
      } else {
        res.status(404).send(injected);
      }
    });
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
