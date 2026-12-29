import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO, { BASE_URL, localBusinessSchema, createFAQSchema, createBreadcrumbSchema } from "@/components/SEO";
import HomeServiceEnquiry from "@/components/HomeServiceEnquiry";
import { KS_STUDIO_NAME, KS_STUDIO_PATH, KS_STUDIO_ADDRESS } from "@/data/ks-nails-studio";

const config = {
  "face-painting": {
    path: "/face-painting-gurgaon",
    title: "Face Painting for Birthday Parties & Events in Gurgaon",
    description: "Enquire about a kids face painting artist, birthday party face painting counter, school carnival or society event in Gurugram with KidSalonia and KS Nails Studio.",
    icon: "🎨", service: "Face painting for an event",
    intro: "Make your celebration more colourful. Ask about a face painting artist or face painting counter for children’s birthdays, themed parties, society events and school carnivals. Share your theme and guest count so we can confirm the right setup.",
    ideas: [["Birthday face painting","Ask about colourful butterflies, animals, superhero-inspired or festival-themed designs suited to the children's ages."],["Society or school carnival","Request a face painting stall or activity counter for your clubhouse, school fair or community celebration."],["Family & corporate events","Enquire about an artist for a family day, wedding reception or other celebration with children."],["Face painting plus nail art","Ask for a combined kids' activity counter and a quote based on guests and duration."]],
    otherPath: "/kids-nail-art-party-gurgaon", otherLabel: "Kids nail art parties",
    faq: [{question:"Can I book a face painter for a birthday party in Gurgaon?",answer:"Yes, send an event enquiry with the date, venue and approximate number of children. KidSalonia and KS Nails Studio enquiries are coordinated by the website team; artist availability and pricing must be confirmed."},{question:"Can a face painting counter come to my society or school?",answer:"You can request a home, clubhouse, school carnival or party venue within our 20 km enquiry area around Sector 67. Travel and availability depend on the address."},{question:"What face paints and designs are available?",answer:"Tell us the children's ages, theme and any skin sensitivities. Ask our team to confirm the paints, age suitability and designs before booking."},{question:"How much does a face painting artist cost?",answer:"Request a quote with event date, duration, venue and guest count. Pricing depends on the setup, artists and travel."}]
  },
  "kids-nail-art": {
    path: "/kids-nail-art-party-gurgaon",
    title: "Kids Nail Art Birthday Parties & Events in Gurgaon",
    description: "Book an enquiry for kids nail painting, nail art birthday party, mini manicure or pamper party at your home, society or event venue with KidSalonia and KS Nails Studio.",
    icon: "💅", service: "Kids nail art for an event",
    intro: "Plan a fun kids nail art party or mini pamper station. Request nail painting, age-appropriate simple designs or a mother-daughter activity at your birthday celebration, home, clubhouse or family event. Tell us your party theme and number of children.",
    ideas: [["Kids birthday nail art party","Ask for a colourful nail art activity station with simple designs and nail painting for your group."],["Mini manicure & pamper party","Enquire about age-appropriate nail grooming, polish options and group activities."],["Nail art counter at events","Ask about a kids nail art stall at a school carnival, society celebration or corporate family day."],["Nail art plus face painting","Request a combined creativity corner and a quote for both activities."]],
    otherPath: "/face-painting-gurgaon", otherLabel: "Face painting parties",
    faq: [{question:"Can I book kids nail art for a birthday party?",answer:"Yes. Request a party quote with date, venue, number of children and preferred theme. Our team confirms staff, setup, price and availability before booking."},{question:"Can kids nail artists come to my home or clubhouse?",answer:"Enquire about homes, society clubhouses, schools and other event venues within the 20 km enquiry area around Sector 67. Exact location, staff and charges must be confirmed."},{question:"Can I book nail art and face painting together?",answer:"Select the combined event option and tell us your guest count and theme. The team will confirm whether both activities can be arranged."},{question:"Are designs suitable for children?",answer:"Share ages and any sensitivities, and ask about the available age-appropriate polish, designs and activity options. Confirm products and pricing with our team before the event."}]
  }
};

export default function EventServices({ kind }: { kind: keyof typeof config }) {
 const c=config[kind], canonical=BASE_URL+c.path;
 return <div className="min-h-screen bg-background">
   <SEO title={c.title+" | KidSalonia & KS Nails"} description={c.description} canonical={canonical} jsonLd={[localBusinessSchema,createFAQSchema(c.faq),createBreadcrumbSchema([{name:"Home",url:BASE_URL},{name:c.title,url:canonical}])]} />
   <Header/><main>
     <section className="bg-gradient-to-br from-rose-100 via-amber-50 to-violet-100 px-5 py-14">
       <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:py-8">
         <div className="self-center"><span aria-hidden="true" className="text-6xl">{c.icon}</span><h1 className="mt-4 text-4xl font-black leading-tight text-slate-950 md:text-5xl">{c.title}</h1>
           <p className="mt-5 text-lg leading-8 text-slate-700">{c.intro}</p>
           <p className="mt-4 font-semibold text-slate-700">KidSalonia &amp; KS Nails Studio enquiries · Sector 67, near Airia Mall · 20 km event enquiry area, subject to confirmation.</p>
           <a href="#event-enquiry" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-bold text-white">Request an event quote</a>
         </div>
         <div id="event-enquiry" className="scroll-mt-36"><HomeServiceEnquiry initialService={c.service}/></div>
       </div>
     </section>
     <section className="mx-auto max-w-6xl px-5 py-12"><h2 className="text-3xl font-black">Choose your party activity</h2>
       <div className="mt-6 grid gap-4 sm:grid-cols-2">{c.ideas.map(([name,detail])=><article key={name} className="rounded-3xl border bg-card p-6"><h3 className="text-xl font-extrabold">{name}</h3><p className="mt-2 leading-7 text-muted-foreground">{detail}</p></article>)}</div>
       <div className="mt-8 flex flex-wrap gap-3"><Link to={c.otherPath} className="rounded-full border bg-white px-5 py-3 font-bold text-primary">{c.otherLabel}</Link><Link to="/family-guides/home-salon-services" className="rounded-full border bg-white px-5 py-3 font-bold text-primary">Home services</Link><Link to="/gurgaon-salon-near-me" className="rounded-full border bg-white px-5 py-3 font-bold text-primary">Find your society</Link></div>
     </section>
     <section className="bg-gradient-to-br from-sky-50 to-pink-50 px-5 py-12"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-black">Event enquiries in Gurgaon &amp; Gurugram</h2><p className="mt-3 max-w-3xl text-muted-foreground">We prioritize Sector 67, Airia Mall, Sohna Road, Badshahpur, Golf Course Extension Road and nearby societies. Enquire for a birthday party, clubhouse, school fair, holiday gathering, wedding or corporate family event up to 20 km from Sector 67; confirm the address and travel before booking.</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><Link to="/find-us" className="rounded-2xl border bg-white p-5"><h3 className="text-xl font-bold">KidSalonia</h3><p className="mt-2 text-sm">Kids &amp; family salon, JMD Suburbio 2, Sector 67, Gurgaon</p></Link><Link to={KS_STUDIO_PATH} className="rounded-2xl border bg-white p-5"><h3 className="text-xl font-bold">{KS_STUDIO_NAME}</h3><p className="mt-2 text-sm">{KS_STUDIO_ADDRESS}</p></Link></div></div></section>
     <section className="mx-auto max-w-6xl px-5 py-12"><h2 className="text-3xl font-black">Frequently asked questions</h2><div className="mt-5 space-y-3">{c.faq.map(q=><details key={q.question} className="rounded-xl border bg-card p-4"><summary className="cursor-pointer font-bold">{q.question}</summary><p className="mt-2 text-muted-foreground">{q.answer}</p></details>)}</div></section>
   </main><Footer/>
 </div>;
}
