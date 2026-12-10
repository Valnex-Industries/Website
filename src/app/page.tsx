import { Navbar } from "@/components/Navbar";
import { HeroScroll } from "@/components/HeroScroll";
import { Manifesto } from "@/components/Manifesto";
import { ProductOrbitShowcase } from "@/components/ProductOrbitShowcase";
import { Strengths } from "@/components/Strengths";
import { Industries } from "@/components/Industries";
import { CtaBand } from "@/components/CtaBand";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { productListSchema } from "@/lib/schema";
import { getProducts } from "@/services/content";

/* The catalogue is edited in the Analytics Portal, which purges this page's
   cache on save. Between saves the page is served from cache, so an editor sees
   their change within a second and a visitor never waits on a database read. */
export const revalidate = 300;

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="relative w-full bg-[color:var(--brand-blue-deep)]">
      {/* Enumerates the range, so an answer engine asked "what does Valnex
          make?" can list it without parsing the animated grid. */}
      <JsonLd data={productListSchema(products)} />
      <Navbar />
      <main>
        <HeroScroll />
        {/* Passed down rather than imported by each component: these are client
            components, so the database read has to happen here and travel as
            props. Each keeps the static catalogue as its default, so none of
            them can render empty. */}
        <ProductOrbitShowcase products={products} />
        <Strengths productCount={products.length} />
        <div className="relative overflow-hidden bg-linear-to-b from-[#02102e] via-[#071c52] to-[color:var(--brand-ink)]">
          <div
            aria-hidden="true"
            className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.07]"
          />
          <Manifesto productCount={products.length} />
          <Industries products={products} />
        </div>
        <CtaBand />
      </main>
      <SiteFooter />
      <FloatingWhatsAppButton />
    </div>
  );
}
