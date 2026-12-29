import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO, { BASE_URL, localBusinessSchema, createFAQSchema, createBreadcrumbSchema } from "@/components/SEO";
import HomeServiceEnquiry from "@/components/HomeServiceEnquiry";
import { HOME_SERVICES_PATH, KS_STUDIO_PATH, KS_STUDIO_NAME, KS_STUDIO_ADDRESS, KS_MAP_URL, ksStudioSchema } from "@/data/ks-nails-studio";
import areas from "@/data/local-priority-areas.json";

const homeServices = [
  { icon:"🌸", title:"Waxing at home", text:"Request waxing at your home. Share your locality and the areas you want waxed to confirm service type, price and availability.", link:"/waxing-gurgaon", label:"Waxing details" },
  { icon:"👶", title:"Mundan at home (onsite)", text:"₹2,100 plus one-way conveyance. Arrange your child's ceremony at home by prior appointment; in-salon Mundan is ₹1,100.", link:"/mundan-ceremony-gurgaon", label:"Mundan details" },
];

const otherServices = [
  {icon:"💅", title:"Manicure & pedicure",text:"Ask about nail shaping, hand and foot grooming, polish and available home packages."},
  {icon:"🎨", title:"Nail art & extensions",text:"Share your preferred design and ask whether home appointments are available."},
  {icon:"✨", title:"Threading, facial & grooming",text:"Ask about suitable home beauty services and appointment availability."},
  {icon:"✂️", title:"Hair styling & family grooming",text:"Tell us which service you need; the team will confirm whether it can be done at home or at the salon."},
];

const faqs = [
  {question:"Which home salon services can I book in Gurgaon?",answer:"KidSalonia accepts home waxing and Mundan requests. Manicure, pedicure, nail art, extensions, facial, threading and other home grooming requests are subject to individual service and staff confirmation."},
  {question:"Do you cover my society within 5 km of Airia Mall?",answer:"We prioritize enquiries in the 5 km area around JMD Suburbio 2, Sector 67. Customers farther away may enquire within our existing 20 km target area. The exact location, route and travel charges must be confirmed before a visit."},
  {question:"How much is Mundan at home?",answer:"Mundan at Home (Onsite) costs ₹2,100 plus one-way conveyance, subject to availability. Mundan at Salon costs ₹1,100."},
  {question:"Where is KS Nails Studio & Academy?",answer:KS_STUDIO_ADDRESS+". You can enquire about studio nail services or academy availability through the website enquiry team."},
  {question:"How do I confirm a home appointment?",answer:"Select your requested service and enter your sector or society. Send a WhatsApp enquiry to KidSalonia and wait for confirmation of the date, staff availability, visit charges and total price."},
];
const canonical = BASE_URL + HOME_SERVICES_PATH;
const serviceSchemas = homeServices.map(service=>({
  "@context":"https://schema.org","@type":"Service",name:service.title,description:service.text,
  url:BASE_URL+service.link,provider:{"@id":localBusinessSchema["@id"]},areaServed:{"@type":"City",name:"Gurugram"}
}));

export default function HomeServices() {
  return <div className="min-h-screen bg-background">
    <SEO title="Salon at Home in Gurgaon | Waxing, Mundan & Nail Care | KidSalonia" description="Home waxing and Mundan in Sector 67 Gurgaon. Ask about home manicure, pedicure, nail art and beauty services near Airia Mall and your society." canonical={canonical} jsonLd={[localBusinessSchema,ksStudioSchema,...serviceSchemas,createFAQSchema(faqs),createBreadcrumbSchema([{name:"Home",url:BASE_URL},{name:"Home Salon Services",url:canonical}])]} />
    <Header />
    <main>
      <section className="bg-gradient-to-br from-rose-50 via-amber-50 to-sky-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div className="self-center">
            <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-950 md:text-6xl">Your salon, at home in Gurgaon</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">Home waxing and baby Mundan by prior appointment. Enquire about manicure, pedicure, nail art and other beauty services at your home, or visit KidSalonia and KS Nails Studio &amp; Academy near Airia Mall.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#home-service-enquiry" className="rounded-full bg-primary px-6 py-3 font-bold text-white">Request home service</a>
              <Link to={KS_STUDIO_PATH} className="rounded-full border border-primary bg-white px-6 py-3 font-bold text-primary">Explore KS Nails Studio</Link>
            </div>
            <p className="mt-5 text-sm font-medium text-slate-600">Priority: nearby families within 5 km of Sector 67. Enquiries beyond this area up to 20 km are checked individually.</p>
          </div>
          <div id="home-service-enquiry" className="scroll-mt-40"><HomeServiceEnquiry /></div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-3xl font-black">Book these home services</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">{homeServices.map(service=><article key={service.title} className="rounded-3xl border bg-card p-6"><span aria-hidden="true" className="text-3xl">{service.icon}</span><h3 className="mt-3 text-xl font-extrabold">{service.title}</h3><p className="mt-2 leading-7 text-muted-foreground">{service.text}</p><Link className="mt-4 inline-block font-bold text-primary underline" to={service.link}>{service.label}</Link></article>)}</div>
        <h2 className="mt-12 text-3xl font-black">Birthday parties &amp; event services</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><Link to="/face-painting-gurgaon" className="rounded-3xl border bg-card p-6"><span aria-hidden="true" className="text-3xl">🎨</span><h3 className="mt-3 text-xl font-bold">Face painting events</h3><p className="mt-2 text-muted-foreground">Birthday parties, school carnivals and society celebrations.</p></Link><Link to="/kids-nail-art-party-gurgaon" className="rounded-3xl border bg-card p-6"><span aria-hidden="true" className="text-3xl">💅</span><h3 className="mt-3 text-xl font-bold">Kids nail art parties</h3><p className="mt-2 text-muted-foreground">Request a nail art counter or mini pamper party at your venue.</p></Link></div>
        <h2 className="mt-12 text-3xl font-black">Other home-service requests</h2>
        <p className="mt-2 text-muted-foreground">These are enquiry options; our team will confirm whether the requested service can be provided at your address.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{otherServices.map(service=><article key={service.title} className="rounded-3xl border bg-card p-5"><span aria-hidden="true" className="text-3xl">{service.icon}</span><h3 className="mt-3 text-lg font-extrabold">{service.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{service.text}</p></article>)}</div>
      </section>
      <section className="bg-gradient-to-br from-violet-50 via-pink-50 to-white px-5 py-12">
        <div className="mx-auto max-w-6xl"><h2 className="text-3xl font-black">Nearby sectors, societies &amp; roads</h2><p className="mt-3 max-w-3xl text-muted-foreground">Our first marketing priority is customers around Sector 67, Sohna Road, Golf Course Extension Road and Airia Mall. These are nearby focus areas, not a verified distance boundary or a guarantee of home service.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">{areas.groups.map(group=><article key={group.label} className="rounded-2xl border bg-white p-5"><h3 className="font-bold">{group.label}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{group.areas.join(" · ")}</p></article>)}</div>
          <Link to="/gurgaon-salon-near-me" className="mt-5 inline-block font-bold text-primary underline">Search your society or other nearby area</Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-5 rounded-3xl border bg-card p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div><h2 className="text-2xl font-extrabold">{KS_STUDIO_NAME}</h2><p className="mt-2 text-muted-foreground">Prefer a nail salon visit? Enquire about nail art, extensions, manicure and pedicure. Studio and academy requests can be routed through our enquiry team.</p><address className="mt-3 not-italic text-sm">{KS_STUDIO_ADDRESS}</address></div>
          <div className="flex flex-wrap gap-3"><Link to={KS_STUDIO_PATH} className="rounded-full bg-primary px-5 py-3 font-bold text-white">Studio details</Link><a href={KS_MAP_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border px-5 py-3 font-bold text-primary">Google Maps</a></div>
        </div>
        <h2 className="mt-12 text-3xl font-black">Home service FAQs</h2>
        <div className="mt-5 space-y-3">{faqs.map(faq=><details key={faq.question} className="rounded-xl border bg-card p-4"><summary className="cursor-pointer font-bold">{faq.question}</summary><p className="mt-2 text-muted-foreground">{faq.answer}</p></details>)}</div>
      </section>
    </main>
    <Footer/>
  </div>;
}
