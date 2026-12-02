import Link from "next/link";
import { FooterIllustration } from "./footer-illustration";

const groups = [
  [
    "Discover",
    [
      ["Food Menu", "/menu"],
      ["Our Story", "/our-story"],
      ["Customer reviews", "/#reviews"],
    ],
  ],
  [
    "Order & visit",
    [
      ["Order online", "/order"],
      ["Our outlet", "/outlet"],
      ["Contact", "/contact"],
      ["FAQs", "/faq"],
    ],
  ],
];

const policies = [
  ["Privacy policy", "/policies/privacy"],
  ["Terms of use", "/policies/terms"],
  ["Ordering policy", "/policies/ordering"],
];

export function StorefrontFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-intro">
          <h2 className="small-heading" lang="hi">
            घर का स्वाद, माँ के हाथ का प्यार।
          </h2>
        </div>
        <div className="footer-columns footer-links storefront-footer-links">
          {groups.map(([title, links]) => (
            <div key={title}>
              <h3>{title}</h3>
              {links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="copyright">
          <p>© {new Date().getFullYear()} Maa Ka Chaska.</p>
          <ul className="footer-legal">
            {policies.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footer-logo" aria-hidden="true">
        <span>
          <FooterIllustration />
          {"aa Ka Chaska."}
        </span>
      </p>
    </footer>
  );
}
