import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import WeeklyBanner from "@/components/WeeklyBanner";
import RealExperiencesSection from "@/components/RealExperiencesSection";
import IntroSection from "@/components/IntroSection";
import HairSection from "@/components/HairSection";
import NailsSection from "@/components/NailsSection";
import SkinSection from "@/components/SkinSection";
import PriceListSection from "@/components/PriceListSection";
import StatsBar from "@/components/StatsBar";
import ProductsSection from "@/components/ProductsSection";
import InsightsSection from "@/components/InsightsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";
import SocialSidebar from "@/components/SocialSidebar";
import SocialProofWidget from "@/components/SocialProofWidget";

const InstagramFeed = lazy(() => import("@/components/InstagramFeed"));

import SEO, {
  BASE_URL,
  createBreadcrumbSchema,
  createFAQSchema,
  createServiceSchema,
  localBusinessSchema,
  organizationSchema,
  websiteSchema,
} from "@/components/SEO";

const homepageFAQs = [
  { question: "What age group does KidSalonia cater to?", answer: "KidSalonia caters to babies, toddlers, kids, teenagers and families. We also offer nail art, manicure and pedicure services for moms and families." },
  { question: "Is KidSalonia safe for toddlers and babies?", answer: "Yes. KidSalonia is designed for children with trained staff, a child-friendly environment and safe products suitable for young kids." },
  { question: "What services does KidSalonia offer?", answer: "KidSalonia offers kids haircuts, baby first haircut, mundan, hair styling, nail art, nail extensions, manicure, pedicure, hairdresser services and family salon services." },
  { question: "Where is KidSalonia located?", answer: "KidSalonia is located at Ground Floor, A-19 JMD Suburbio 2, Gurugram, Haryana 122101, near Airia Mall and Golf Course Extension Road." },
  { question: "How much does a kids haircut cost at KidSalonia?", answer: "Boys haircuts start from ₹299 and girls haircuts start from ₹499. For updated prices on mundan, nail art, manicure and pedicure, call +91 81303 07036 or +91 97738 64949." },
  { question: "Does KidSalonia provide mundan services?", answer: "Yes. Mundan at the salon is ₹1,100; Mundan at home is ₹2,100 plus one-way conveyance, subject to availability. Contact us to confirm your appointment." },
];

const homepageServiceSchema = createServiceSchema({
  name: "Kids Salon, Nail Art, Mundan, Manicure and Pedicure in Gurgaon",
  description: "KidSalonia offers child-friendly salon services in Gurugram including kids haircut, baby first haircut, mundan, nail art, nail extensions, manicure, pedicure and hairdresser services.",
  url: `${BASE_URL}/`,
  serviceType: "Kids Salon, Nail Studio and Hairdresser Services",
});

const homepageBreadcrumbSchema = createBreadcrumbSchema([{ name: "Home", url: `${BASE_URL}/` }]);

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SEO
        title="Kids Salon in Gurgaon | Haircuts, Nails & Mundan | KidSalonia"
        description="Book kids haircuts, baby first haircuts, nail art, manicure, pedicure and Mundan at KidSalonia, Sector 67 Gurgaon near Airia Mall. Home service enquiries welcome."
        canonical={`${BASE_URL}/`}
        jsonLd={[organizationSchema, websiteSchema, localBusinessSchema, homepageServiceSchema, createFAQSchema(homepageFAQs), homepageBreadcrumbSchema]}
      />

      <Header />
      <SocialSidebar />
      <HeroBanner />
      <WeeklyBanner />
      <RealExperiencesSection />
      <IntroSection />
      <section className="mx-auto max-w-4xl px-6 py-6 text-center">
        <h2 className="text-2xl font-bold">Kids &amp; Family Salon Near You in Gurgaon</h2>
        <p className="mt-2 text-muted-foreground">Looking for Kid Salonia or Kids Salonia? Visit KidSalonia at A-19 JMD Suburbio 2, Sector 67, near Airia Mall. We welcome families from Sohna Road, Golf Course Extension Road, Southern Peripheral Road and nearby residential communities. Home waxing and Mundan enquiries prioritize families within 5 km of Sector 67, with wider enquiries up to 20 km subject to availability and travel charges. Discover KS Nails Studio &amp; Academy opposite Airia Mall for nail studio and academy enquiries.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {[
            ["Kids Haircuts", "/kids-haircut-gurgaon"], ["Baby First Haircut", "/baby-first-haircut"], ["Mundan at Home or Salon", "/mundan-ceremony-gurgaon"],
            ["Nail Art", "/nail-art-gurgaon"], ["Manicure", "/manicure-gurgaon"], ["Pedicure", "/pedicure-gurgaon"],
            ["Face Painting Events", "/face-painting-gurgaon"], ["Kids Nail Art Parties", "/kids-nail-art-party-gurgaon"], ["Home Salon Services", "/family-guides/home-salon-services"], ["KS Nails Studio & Academy", "/ks-nails-studio-and-academy"], ["Nearby Areas & Societies", "/gurgaon-salon-near-me"],
          ].map(([label, to]) => <Link key={to} to={to} className="rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary hover:underline">{label}</Link>)}
        </div>
      </section>
      <HairSection />
      <NailsSection />
      <SkinSection />
      <PriceListSection />
      <StatsBar />
      <ProductsSection />
      <InsightsSection />
      <TestimonialsSection />
      <div id="gallery" className="scroll-mt-40"><GallerySection /></div>
      <section id="social-media" className="scroll-mt-40">
        <Suspense fallback={<div className="flex min-h-96 items-center justify-center bg-gradient-to-b from-white via-pink-50/70 to-orange-50 font-semibold text-primary" role="status">Loading Instagram&hellip;</div>}>
          <InstagramFeed />
        </Suspense>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h2 className="text-2xl font-bold">Questions about your salon visit</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">{homepageFAQs.map(({ question, answer }) => (
          <details key={question} className="rounded-xl border bg-card p-4">
            <summary className="cursor-pointer font-semibold">{question}</summary>
            <p className="mt-2 text-sm text-muted-foreground">{answer}</p>
          </details>
        ))}</div>
      </section>
      <SocialProofWidget />
      <div id="find-us" className="scroll-mt-40"><Footer /></div>
    </div>
  );
};

export default Index;
