import SiteChrome from "@/components/SiteChrome";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { EMAIL_IS_PLACEHOLDER } from "@/data/business";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, telephone: SITE.phone, ...(EMAIL_IS_PLACEHOLDER ? {} : { email: SITE.email }), areaServed: "US" }} />
      <SiteChrome>{children}</SiteChrome>
    </>
  );
}
