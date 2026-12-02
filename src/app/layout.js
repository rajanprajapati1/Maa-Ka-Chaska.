import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@/styles/globals.css";
import "@/styles/storefront.css";
import { FAQAssistant } from "@/components/storefront/faq-assistant";
import { StorefrontFooter } from "@/components/storefront/site-footer";
import { SiteHeader } from "@/components/storefront/site-header";

export const metadata = {
  title: {
    default: "Maa Ka Chaska | Ghar ka swaad",
    template: "%s | Maa Ka Chaska",
  },
  description:
    "Maa Ka Chaska brings homestyle Indian food to your table. Explore the menu, prepare a WhatsApp order and find our outlet.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body style={{ fontFamily: "Poppins, Arial, Helvetica, sans-serif" }}>
        <SiteHeader />
        {children}
        <StorefrontFooter />
        <FAQAssistant />
      </body>
    </html>
  );
}
