import { useState } from "react";
import priorityAreas from "@/data/local-priority-areas.json";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO, { BASE_URL, createBreadcrumbSchema, createFAQSchema, localBusinessSchema } from "@/components/SEO";

const services = [
  ["Kids haircuts for babies, toddlers, boys & girls", "/kids-haircut-gurgaon"],
  ["Baby first haircut", "/baby-first-haircut"],
  ["Mundan at Salon & Home", "/mundan-ceremony-gurgaon"],
  ["Kids & Adult Nail Art", "/nail-art-gurgaon"],
  ["Kids & Adult Manicure", "/manicure-gurgaon"],
  ["Kids & Adult Pedicure", "/pedicure-gurgaon"],
  ["Gel & Acrylic Nail Extensions", "/nails"],
  ["Hair Styling & Hair Spa", "/hair"],
  ["At-Home Waxing", "/waxing-gurgaon"],
  ["Birthday & Event Face Painting", "/face-painting-gurgaon"],
  ["Kids Nail Art Birthday Parties", "/kids-nail-art-party-gurgaon"],
  ["Home Salon Enquiries", "/family-guides/home-salon-services"],
  ["KS Nails Studio & Academy", "/ks-nails-studio-and-academy"],
] as const;

const localities = [
  "Sector 47", "Sector 48", "Sector 49", "Sector 50", "Sector 51", "Sector 52", "Sector 53", "Sector 54", "Sector 55", "Sector 56", "Sector 57", "Sector 58", "Sector 59", "Sector 60", "Sector 61", "Sector 62", "Sector 63", "Sector 64", "Sector 65", "Sector 66", "Sector 67", "Sector 68", "Sector 69", "Sector 70", "Sector 71", "Sector 72", "Sector 73", "Sector 74", "Sector 75", "Sector 76", "Sector 77", "Sector 78", "Sector 79", "Sector 80", "Sector 81", "Sector 82", "Sector 83", "Sector 84", "Sector 85", "Sector 86", "Sector 87", "Sector 88", "Sector 89", "Sector 90", "Golf Course Road", "Golf Course Extension Road", "Sohna Road", "Southern Peripheral Road", "Dwarka Expressway", "MG Road Gurgaon", "DLF Phase 1", "DLF Phase 2", "DLF Phase 3", "DLF Phase 4", "DLF Phase 5", "Sushant Lok 1", "Sushant Lok 2", "South City 1", "South City 2", "Nirvana Country", "Palam Vihar", "Orchid Petals", "M3M Golf Estate", "Emaar Emerald Hills", "Emaar Marbella", "Ireo Victory Valley", "Ireo Uptown", "Tulip Violet", "Bestech Spa Next", "Vatika City", "Central Park Resorts", "JMD Suburbio 2", "Airia Mall", "M3M Merlin", "M3M Urbana", "M3M Cosmopolitan", "M3M Latitude", "M3M Sky City", "M3M Escala", "M3M Woodshire", "M3M Sierra 68", "M3M Natura", "M3M Marina", "Emaar Palm Drive", "Emaar Palm Terraces", "Emaar Digi Homes", "Emaar Imperial Gardens", "Emaar Gurgaon Greens", "Emaar Palm Hills", "Emaar Emerald Floors", "Emaar Emerald Estate", "Ireo Grand Arch", "Ireo Skyon", "Ireo Corridors", "Ireo City", "Pioneer Park", "Pioneer Presidia", "Pioneer Araya", "Conscient Hines Elevate", "Conscient Heritage One", "Tata Primanti", "Tata Raisina Residency", "Mahindra Luminare", "Trump Towers Gurgaon", "Paras Irene", "Paras Dews", "Paras Quartier", "Adani Samsara", "Adani Brahma Samsara", "Adani Oyster Grande", "BPTP Freedom Park Life", "BPTP Park Prime", "BPTP Astaire Gardens", "Bestech Park View Spa", "Bestech Park View Grand Spa", "Bestech Park View City", "Bestech Park View Ananda", "Bestech Altura", "Central Park Flower Valley", "Central Park II", "Central Park The Room", "Unitech Uniworld Gardens", "Unitech Uniworld Resorts", "Unitech Escape", "Unitech Fresco", "Unitech Harmony", "Unitech Close", "Unitech South City", "Vipul World", "Vipul Greens", "Vipul Belmonte", "Tulip Orange", "Tulip Purple", "Tulip Lemon", "Tulip White", "Tulip Ivory", "Tulip Monsella", "CHD Avenue 71", "CHD Vann", "Spaze Privy", "Spaze Privy The Address", "Spaze Privy AT4", "Uppal Southend", "Malibu Towne", "Mayfield Garden", "Rosewood City", "Greenwood City", "Ardee City", "Sun City", "South City", "DLF The Aralias", "DLF The Magnolias", "DLF The Camellias", "DLF Park Place", "DLF The Belaire", "DLF The Crest", "DLF New Town Heights", "DLF Garden City", "DLF Ultima", "DLF Primus", "DLF Regal Gardens", "DLF Skycourt", "DLF Alameda", "DLF Privana", "Godrej Summit", "Godrej Frontier", "Godrej Aria", "Godrej Nature Plus", "Godrej Air", "Godrej Meridien", "Sobha City", "Sobha International City", "ATS Kocoon", "ATS Triumph", "Raheja Revanta", "Raheja Atlantis", "Mapsko Mount Ville", "Mapsko Casa Bella", "Mapsko Royale Ville", "Mapsko Paradise", "Ansal Esencia", "Ansal API Palam Vihar", "Suncity Avenue 76", "Suncity Township", "SS The Leaf", "SS Almeria", "SS Hibiscus", "Signature Global Park", "Signature Global City 63A", "Signature Global City 81", "Signature Global City 92", "AIPL Peaceful Homes", "AIPL Club Residences", "AIPL The Peaceful Homes", "ILD Grand", "ILD Greens", "Reach 3 Roads", "WorldMark Gurgaon", "Good Earth City Centre", "Baani Square", "Hong Kong Bazaar", "Galleria Market", "Vyapar Kendra", "Huda City Centre", "Cyber City", "Udyog Vihar", "New Gurgaon"
] as const;


const faqs = [
  { question: "Where is KidSalonia located in Gurgaon?", answer: "KidSalonia is at Ground Floor, A-19 JMD Suburbio 2, Sector 67, Gurugram, Haryana 122101, near Airia Mall and Golf Course Extension Road." },
  { question: "Can I request a salon appointment from my society?", answer: "Yes. Families from Gurgaon sectors and societies can book at our Sector 67 salon. For selected home services, enquire within 20 km and confirm availability, travel distance, charges and timing with the team." },
  { question: "What is the price for Mundan at home or at the salon?", answer: "Mundan at Salon is ₹1,100. Mundan at Home (Onsite) is ₹2,100 plus one-way conveyance, subject to confirmed location and staff availability." },
];

export default function GurgaonLocalSalon() {
  const [query, setQuery] = useState("");
  const nearby = [...new Set([...priorityAreas.groups.flatMap(group => group.areas), ...localities])];
  const filtered = nearby.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()));
  const whatsapp = "https://wa.me/918130307036?text=" + encodeURIComponent("Hi KidSalonia, please confirm salon or home-service availability for my area" + (query.trim() ? ": " + query.trim() : "") + ".");
  return <div className="min-h-screen bg-background">
    <SEO title="Kids & Family Salon Near You in Gurgaon | KidSalonia" description="Find kids haircuts, baby first haircut, nail art, manicure, pedicure and Mundan near Sector 67, Gurgaon. Enquire about home services within 20 km." canonical={`${BASE_URL}/gurgaon-salon-near-me`} jsonLd={[localBusinessSchema, createFAQSchema(faqs), createBreadcrumbSchema([{name:"Home",url:BASE_URL},{name:"Gurgaon Salon Near Me",url:`${BASE_URL}/gurgaon-salon-near-me`}])]} />
    <Header />
    <main>
      <section className="bg-gradient-to-br from-pink-50 via-white to-sky-50 px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 md:text-6xl">Kids &amp; Family Salon Near You in Gurgaon</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">Visit KidSalonia in Sector 67 near Airia Mall for children's haircuts, first haircuts, nail art, manicure and pedicure. We welcome families from Sohna Road, Golf Course Extension Road, SPR, DLF and nearby residential communities. Our first priority is the 5 km neighbourhood around Sector 67, with wider home enquiries up to 20 km. Visit KS Nails Studio &amp; Academy opposite Airia Mall for nail studio enquiries. Availability and conveyance depend on your specific address and appointment.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/book" className="rounded-full bg-primary px-6 py-3 font-bold text-white">Book Appointment</Link>
            <Link to="/find-us" className="rounded-full border border-primary px-6 py-3 font-bold text-primary">Directions</Link>
            <a href="tel:+919773864949" className="rounded-full border border-primary px-6 py-3 font-bold text-primary">Call 97738 64949</a>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-10">
        <h2 className="text-3xl font-black">Find the right salon service</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.map(([label,to])=><Link key={to} to={to} className="rounded-2xl border bg-card p-5 font-bold text-primary hover:underline">{label}</Link>)}</div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-10">
        <h2 className="text-3xl font-black">Visiting from your sector or residential society?</h2>
        <div className="mt-4 rounded-2xl border bg-card p-4"><h3 className="font-bold">5 km priority areas around JMD Suburbio 2</h3><p className="mt-2 text-sm text-muted-foreground">Start with Sector 67, 67A, 68, 66, Sohna Road, Ramgarh, Badshahpur and nearby societies. Individual distances are not verified. <Link to="/family-guides/home-salon-services" className="font-bold text-primary underline">View home-service options</Link>.</p></div>
        <p className="mt-3 max-w-3xl text-muted-foreground">Search your sector, society, road or landmark below. This directory helps you plan your visit or ask about service availability; it is not a list of branches or a guarantee that every listed address falls within 20 km.</p>
        <label htmlFor="salon-locality" className="mt-5 block font-semibold">Enter your area</label>
        <div className="mt-2 flex flex-wrap gap-3">
          <input id="salon-locality" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="e.g. Sector 67, M3M Golf Estate" className="min-w-0 flex-1 rounded-xl border bg-background p-3" />
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-primary px-5 py-3 font-bold text-white">Check availability</a>
        </div>
        <details className="mt-5 rounded-2xl border bg-card p-4" open={query.trim().length > 0 || undefined}>
          <summary className="cursor-pointer font-bold">Browse nearby Gurgaon areas ({filtered.length})</summary>
          {filtered.length ? <div className="mt-4 flex flex-wrap gap-2">{filtered.map((locality)=><button type="button" key={locality} onClick={()=>setQuery(locality)} className="rounded-full border px-3 py-2 text-sm hover:border-primary hover:text-primary">{locality}</button>)}</div> : <p className="mt-3 text-muted-foreground">Your area is not listed? Send your locality to our team to check availability.</p>}
        </details>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-10">
        <h2 className="text-3xl font-black">Family salon guides</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">{[["First haircut and toddler visits","first-haircut"],["Family nail care and grooming","family-nail-care"],["Mundan at home or salon","family-mundan"],["Plan a salon visit from your society","society-salon-visit"],["Home salon services and availability","home-salon-services"]].map(([label,slug])=><Link key={slug} to={"/family-guides/"+slug} className="rounded-2xl border bg-card p-5 font-bold text-primary">{label}</Link>)}</div>
      </section>
      <section className="bg-slate-50 px-5 py-14"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-black">Frequently asked questions</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{faqs.map(f => <article key={f.question} className="rounded-2xl bg-white p-5 shadow-sm"><h3 className="font-black">{f.question}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{f.answer}</p></article>)}</div></div></section>
    </main>
    <Footer />
  </div>;
}
