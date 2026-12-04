// Offline brand-query research only. Do not publish as SEO keywords.
const brand = "kidsalonia";
const alphabet = "abcdefghijklmnopqrstuvwxyz";
function edits(s) {
  const out = new Set();
  for (let i=0;i<=s.length;i++) {
    for (const c of alphabet) out.add(s.slice(0,i)+c+s.slice(i));
    if(i===s.length) continue;
    out.add(s.slice(0,i)+s.slice(i+1));
    for(const c of alphabet) out.add(s.slice(0,i)+c+s.slice(i+1));
    if(i+1<s.length) out.add(s.slice(0,i)+s[i+1]+s[i]+s.slice(i+2));
    if(i>0) out.add(s.slice(0,i)+" "+s.slice(i));
  }
  return out;
}
const seeds = [brand,"kid salonia","kids salonia","kidsaloniya","kidsalonya","kidzalonia","kidzsalonia","kidsalona","kidsalon","kidsonia","kidsaloni","kid saloniya"];
const variants = new Set(seeds);
for(const seed of seeds) for(const a of edits(seed)) variants.add(a);
for(const a of edits(brand)) for(const b of edits(a)) variants.add(b);
const modifiers = [""," gurgaon"," gurugram"," near me"," sector 67"," salon"," haircut"," nail art"," manicure"," pedicure"," mundan"," mundan at home"];
// Output candidates for offline review, not automatic ad activation.
console.log("query");
for(const v of [...variants].sort()) for(const m of modifiers) console.log(v+m);
