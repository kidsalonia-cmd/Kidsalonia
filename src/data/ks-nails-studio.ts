import { BASE_URL } from "@/components/SEO";

export const KS_STUDIO_NAME = "KS Nails Studio & Academy";
export const KS_STUDIO_PATH = "/ks-nails-studio-and-academy";
export const HOME_SERVICES_PATH = "/family-guides/home-salon-services";
export const KS_STUDIO_ADDRESS = "19-A, Ground Floor, JMD Suburbio 2, opposite Airia Mall, near Zudio and Croma, Gurugram, Haryana 122102";
const mapQuery = KS_STUDIO_NAME + ", " + KS_STUDIO_ADDRESS;
export const KS_MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery);
export const KS_GOOGLE_URL = "https://www.google.com/search?q=" + encodeURIComponent(mapQuery);

// The name and postal address are supplied by the business owner’s Business Profile screenshot.
// No unverified telephone, hours, coordinates, ratings, or Google Place ID are attached to this listing.
export const ksStudioSchema = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  "@id": BASE_URL + KS_STUDIO_PATH + "#studio",
  name: KS_STUDIO_NAME,
  url: BASE_URL + KS_STUDIO_PATH,
  description: "Nail studio and academy in JMD Suburbio 2, opposite Airia Mall, Gurugram. Enquire about nail care, nail art and appointment availability.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "19-A, Ground Floor, JMD Suburbio 2, opposite Airia Mall, near Zudio and Croma",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122102",
    addressCountry: "IN",
  },
  hasMap: KS_MAP_URL,
};
