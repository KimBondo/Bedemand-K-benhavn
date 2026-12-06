/**
 * Link i sidefoden, som åbner cookie-banneret igen, så samtykket kan trækkes tilbage.
 * (CookieConsent lytter efter #cookieindstillinger.)
 */
export default function CookieLink() {
  return (
    <a href="#cookieindstillinger" style={{ color: "#3D6B4F", textDecoration: "underline" }}>
      Cookieindstillinger
    </a>
  );
}
