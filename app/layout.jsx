
import "./globals.scss";

export default async function RootLayout({ children }) {
  const slug = process.env.SITE_SLUG;

  const res = await fetch(
    `https://blinkflo-backend.onrender.com/api/websites/${slug}`,
    { cache: "no-store" }
  );

  const site = await res.json();

  // GOOGLE FONT LINKS
  const primaryGoogleLink =
    site.fonts?.primary?.type === "google"
      ? `https://fonts.googleapis.com/css2?family=${site.fonts.primary.family.replace(/ /g, "+")}:wght@${site.fonts.primary.weights.join(";")}&display=swap`
      : null;

  const secondaryGoogleLink =
    site.fonts?.secondary?.type === "google"
      ? `https://fonts.googleapis.com/css2?family=${site.fonts.secondary.family.replace(/ /g, "+")}:wght@${site.fonts.secondary.weights.join(";")}&display=swap`
      : null;

  // CUSTOM FONT CSS
  const primaryCustomFont =
    site.fonts?.primary?.type === "custom"
      ? `@font-face { font-family: 'PrimaryFont'; src: url(${site.fonts.primary.url}) format('truetype'); }`
      : "";

  const secondaryCustomFont =
    site.fonts?.secondary?.type === "custom"
      ? `@font-face { font-family: 'SecondaryFont'; src: url(${site.fonts.secondary.url}) format('truetype'); }`
      : "";

  return (
    <html lang="en">
      <head>
        <title>{site.websiteName}</title>
        <link rel="icon" href={site.favicon} />

        {primaryGoogleLink && <link href={primaryGoogleLink} rel="stylesheet" />}
        {secondaryGoogleLink && <link href={secondaryGoogleLink} rel="stylesheet" />}

        {/* CUSTOM FONTS */}
        <style>{`
          ${primaryCustomFont}
          ${secondaryCustomFont}

          :root {
            --font-lato: ${site.fonts.primary.type === "google" ? site.fonts.primary.family : "PrimaryFont"};
            --font-jakarata: ${site.fonts.secondary.type === "google" ? site.fonts.secondary.family : "SecondaryFont"};

            --color-lime: ${site?.colors?.[0]?.code};
            --color-blue-500: ${site?.colors?.[1]?.code};
            --color-white: ${site?.colors?.[2]?.code};
            --color-blue-400: ${site?.colors?.[3]?.code};
          }
        `}</style>
      </head>

      <body style={{ fontFamily: "var(--font-lato)" }}>
        {children}
      </body>
    </html>
  );
}
