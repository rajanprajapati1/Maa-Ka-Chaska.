function publicLink(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

const whatsapp = process.env.STOREFRONT_WHATSAPP?.replace(/[\s()+-]/g, "");

export const business = {
  whatsapp: /^[1-9]\d{7,14}$/.test(whatsapp ?? "") ? whatsapp : null,
  phone: process.env.STOREFRONT_PHONE?.trim() || null,
  address: process.env.STOREFRONT_OUTLET_ADDRESS?.trim() || null,
  hours: process.env.STOREFRONT_OUTLET_HOURS?.trim() || null,
  instagram: publicLink(process.env.STOREFRONT_INSTAGRAM),
  facebook: publicLink(process.env.STOREFRONT_FACEBOOK),
};
