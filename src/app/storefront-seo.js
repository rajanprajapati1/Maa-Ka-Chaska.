const brand = "Maa Ka Chaska";
const socialImage = "/storefront/thali-hero.webp";

function getSiteOrigin() {
  const configuredUrl = process.env.STOREFRONT_SITE_URL?.trim();
  if (configuredUrl) {
    try {
      const { protocol, origin } = new URL(configuredUrl);
      if (protocol === "http:" || protocol === "https:") return origin;
    } catch {
      return null;
    }
  }

  return process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : null;
}

export const siteOrigin = getSiteOrigin();

export function siteUrl(path) {
  return siteOrigin ? new URL(path, siteOrigin).href : undefined;
}

export function pageMetadata({ title, description, path }) {
  const socialTitle =
    path === "/" ? `${brand} | ${title}` : `${title} | ${brand}`;
  const url = siteUrl(path);
  const image = siteUrl(socialImage);

  return {
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: brand,
      locale: "en_IN",
      type: "website",
      images: image
        ? [
            {
              url: image,
              alt: "An Indian thali with dal, paneer, rice and roti",
            },
          ]
        : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images: image ? [image] : undefined,
    },
  };
}
