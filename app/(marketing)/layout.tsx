import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { StickyMobileCta } from "@/components/layout/sticky-mobile-cta";
import { getSiteSettings } from "@/lib/site-settings";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 pb-[70px] md:pb-0">{children}</main>
      <StickyMobileCta
        phoneHref={settings.phoneHref}
        whatsappHref={settings.whatsappHref}
      />
      <SiteFooter />
    </div>
  );
}
