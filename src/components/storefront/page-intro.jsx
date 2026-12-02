import { Badge } from "@/components/ui/badge";

export function StorefrontIntro({ title, hindi, children }) {
  return (
    <header className="storefront-intro">
      {hindi && (
        <Badge className="storefront-kicker" lang="hi">
          {hindi}
        </Badge>
      )}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}
