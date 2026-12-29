import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO, { BASE_URL, createFAQSchema, createBreadcrumbSchema } from "@/components/SEO";
import HomeServiceEnquiry from "@/components/HomeServiceEnquiry";
import { KS_STUDIO_NAME, KS_STUDIO_ADDRESS, KS_STUDIO_PATH, HOME_SERVICES_PATH, KS_MAP_URL, KS_GOOGLE_URL, ksStudioSchema } from "@/data/ks-nails-studio";

const faqs = [
  {question:"Where is KS Nails Studio & Academy in Gurgaon?",answer:KS_STUDIO_ADDRESS+"."},
  {question:"How can I ask about nail art or manicure and pedicure?",answer:"Send an enquiry with your requested service and preferred appointment. Our website enquiry team can confirm studio availability and pricing."},
  {question:"Can I enquire about nail treatments at home?",answer:"Yes. Use our home-service enquiry form and select the nail service you need. Home nail treatments are subject to service, location and staff confirmation."},
  {question:"How can I ask about the nail academy?",answer:"Select KS Nails Studio academy enquiry and ask about available training, fees and schedule. The team will confirm current details."},
];

export default function KSNailsStudio(){
  const canonical=BASE_URL+KS_STUDIO_PATH;
  return <div className="min-h-screen bg-background">
    <SEO title="KS Nails Studio & Academy | Nail Salon Gurgaon | KidSalonia" description="Find KS Nails Studio & Academy at JMD Suburbio 2 opposite Airia Mall, Gurugram. Enquire about nail art, extensions, manicure, pedicure and home appointments." canonical={canonical} jsonLd={[ksStudioSchema,createFAQSchema(faqs),createBreadcrumbSchema([{name:"Home",url:BASE_URL},{name:KS_STUDIO_NAME,url:canonical}])]} />
    <Header/>
    <main>
      <section className="bg-gradient-to-br from-pink-100 via-white to-violet-50 px-5 py-14">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <div className="self-center"><h1 className="text-4xl font-black leading-tight text-slate-950 md:text-6xl">{KS_STUDIO_NAME}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">Nail studio and academy in Gurugram, opposite Airia Mall. Discover nail care and nail design enquiries, or ask about a home beauty service through the KidSalonia website.</p>
            <address className="mt-5 rounded-2xl border bg-white p-5 not-italic"><strong className="block">Visit the studio</strong><span className="mt-2 block text-muted-foreground">{KS_STUDIO_ADDRESS}</span></address>
            <div className="mt-5 flex flex-wrap gap-3"><a href={KS_MAP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-6 py-3 font-bold text-white">Get directions</a><a href={KS_GOOGLE_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border bg-white px-6 py-3 font-bold text-primary">Find on Google</a><Link to={HOME_SERVICES_PATH} className="rounded-full border bg-white px-6 py-3 font-bold text-primary">Home services</Link></div>
          </div>
          <HomeServiceEnquiry initialService="KS Nails Studio salon appointment"/>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-3xl font-extrabold">Explore nail care &amp; academy enquiries</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["💅","Nail art & designs","/nail-art-gurgaon"],["✨","Gel & acrylic nail extensions","/nails"],["🌷","Manicure","/manicure-gurgaon"],["🫧","Pedicure","/pedicure-gurgaon"]].map(([icon,label,path])=><Link key={path} to={path} className="rounded-2xl border bg-card p-5 hover:border-primary"><span aria-hidden="true" className="text-3xl">{icon}</span><h3 className="mt-3 font-extrabold">{label}</h3><p className="mt-1 text-sm text-muted-foreground">See KidSalonia service information</p></Link>)}</div>
        <div className="mt-7 flex flex-wrap gap-3"><Link to="/kids-nail-art-party-gurgaon" className="rounded-full border bg-card px-5 py-3 font-bold text-primary">Kids nail art birthday &amp; event bookings</Link><Link to="/face-painting-gurgaon" className="rounded-full border bg-card px-5 py-3 font-bold text-primary">Face painting events</Link></div>
        <p className="mt-5 text-muted-foreground">Please confirm KS Nails Studio's own service menu, prices and current academy dates before visiting. For kids haircuts and Mundan, visit <Link to="/" className="font-bold text-primary underline">KidSalonia</Link>.</p>
        <h2 className="mt-10 text-3xl font-extrabold">Frequently asked questions</h2><div className="mt-5 space-y-3">{faqs.map(faq=><details key={faq.question} className="rounded-xl border bg-card p-4"><summary className="cursor-pointer font-bold">{faq.question}</summary><p className="mt-2 text-muted-foreground">{faq.answer}</p></details>)}</div>
      </section>
    </main><Footer/>
  </div>;
}
