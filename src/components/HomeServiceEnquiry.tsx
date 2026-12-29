import { useState, type FormEvent } from "react";
import { BUSINESS_PHONE, BUSINESS_PHONE_ALT } from "@/components/SEO";

const options = [
  "Waxing at home",
  "Face painting for an event",
  "Kids nail art for an event",
  "Face painting and kids nail art event",
  "Mundan at home (onsite)",
  "Manicure at home (enquiry)",
  "Pedicure at home (enquiry)",
  "Nail art or nail extensions at home (enquiry)",
  "Threading or facial at home (enquiry)",
  "Hair styling or other home grooming (enquiry)",
  "KS Nails Studio salon appointment",
  "KS Nails Studio academy enquiry",
];

export default function HomeServiceEnquiry({ initialService = options[0] }: { initialService?: string }) {
  const [service, setService] = useState(initialService);
  const [area, setArea] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [details, setDetails] = useState("");
  const [eventType, setEventType] = useState("Birthday party");
  const [guests, setGuests] = useState("");
  const [venue, setVenue] = useState("");
  const [brand, setBrand] = useState("Either team");
  const [waxArea, setWaxArea] = useState("");
  const isEvent = service.includes("an event") || service.includes("art event");
  const isWaxing = service === "Waxing at home";
  const enquiry = "Hi KidSalonia, I would like to enquire about " + service +
    ". Area/society: " + area.trim() +
    (isEvent ? ". Event: " + eventType + ". Venue: " + (venue.trim() || "To be confirmed") + ". Approximate guests: " + (guests || "To be confirmed") + ". Preferred team: " + brand : "") +
    (isWaxing && waxArea ? ". Waxing requested: " + waxArea : "") +
    (date ? ". Preferred date: " + date : "") +
    (time ? ". Preferred time: " + time : "") +
    (details.trim() ? ". Details: " + details.trim() : "") +
    ". Please confirm availability, total price and any travel charges.";
  const whatsapp = "https://wa.me/918130307036?text=" + encodeURIComponent(enquiry);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!area.trim()) return;
    window.location.assign(whatsapp);
  };
  return <form onSubmit={submit} className="rounded-3xl border bg-card p-5 shadow-sm md:p-8">
    <h2 className="text-2xl font-extrabold">{isEvent ? "Request an event quote" : "Request an appointment"}</h2>
    <p className="mt-2 text-sm text-muted-foreground">Send your request to the KidSalonia enquiry team. No appointment is confirmed until the team replies.</p>
    <div className="mt-5 grid gap-4">
      <label className="grid gap-1.5 text-sm font-semibold">Service
        <select value={service} onChange={e=>setService(e.target.value)} className="w-full rounded-xl border bg-background p-3">{options.map(option=><option key={option}>{option}</option>)}</select>
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">Sector or society
        <input required maxLength={120} value={area} onChange={e=>setArea(e.target.value)} placeholder="e.g. Sector 67, Ansal Esencia" className="w-full rounded-xl border bg-background p-3" />
      </label>
      {isWaxing && <label className="grid gap-1.5 text-sm font-semibold">Waxing requirement
        <select value={waxArea} onChange={e=>setWaxArea(e.target.value)} className="w-full rounded-xl border bg-background p-3"><option value="">Select or describe below</option>{["Full body","Full or half arms","Full or half legs","Underarms","Arms, legs and underarms","Face / upper lip / chin","Back or stomach","Other / preferred wax type"].map(v=><option key={v}>{v}</option>)}</select>
      </label>}
      {isEvent && <>
        <label className="grid gap-1.5 text-sm font-semibold">Event type<select value={eventType} onChange={e=>setEventType(e.target.value)} className="w-full rounded-xl border bg-background p-3">{["Birthday party","Society or clubhouse event","School event or carnival","Corporate family day","Wedding or family gathering","Other celebration"].map(v=><option key={v}>{v}</option>)}</select></label>
        <label className="grid gap-1.5 text-sm font-semibold">Venue / society clubhouse<input required value={venue} onChange={e=>setVenue(e.target.value)} maxLength={120} placeholder="Home, clubhouse, school or party venue" className="w-full rounded-xl border bg-background p-3"/></label>
        <label className="grid gap-1.5 text-sm font-semibold">Approximate number of guests<input required type="number" min="1" max="10000" value={guests} onChange={e=>setGuests(e.target.value)} className="w-full rounded-xl border bg-background p-3"/></label>
        <label className="grid gap-1.5 text-sm font-semibold">Preferred team<select value={brand} onChange={e=>setBrand(e.target.value)} className="w-full rounded-xl border bg-background p-3">{["Either team","KidSalonia","KS Nails Studio & Academy"].map(v=><option key={v}>{v}</option>)}</select></label>
      </>}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">Preferred date {isEvent ? "(required)" : "(optional)"}
          <input type="date" required={isEvent} value={date} onChange={e=>setDate(e.target.value)} className="w-full rounded-xl border bg-background p-3" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">Preferred time (optional)
          <input type="time" value={time} onChange={e=>setTime(e.target.value)} className="w-full rounded-xl border bg-background p-3" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">Additional service details (optional)
        <textarea rows={3} maxLength={300} value={details} onChange={e=>setDetails(e.target.value)} placeholder="Share your needs; please do not enter payment or sensitive information." className="w-full resize-y rounded-xl border bg-background p-3" />
      </label>
      <button type="submit" disabled={!area.trim()} className="rounded-full bg-emerald-600 px-6 py-3.5 font-extrabold text-white disabled:opacity-50">{isEvent ? "Request event quote on WhatsApp" : "Send enquiry on WhatsApp"}</button>
      <div className="flex flex-wrap gap-3 text-sm font-bold text-primary"><a href={"tel:"+BUSINESS_PHONE}>Call 81303 07036</a><a href={"tel:"+BUSINESS_PHONE_ALT}>Call 97738 64949</a></div>
    </div>
  </form>;
}
