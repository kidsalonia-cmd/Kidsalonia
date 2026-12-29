/**
 * Offline research only. Generates candidate searches, not measured Google demand,
 * ranking data, hidden website text, ad targeting or indexable pages.
 * Default output stays outside Vite's public directory and is gitignored.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve, relative } from "node:path";

const root = process.cwd();
const areaData = JSON.parse(readFileSync(resolve(root,"src/data/local-priority-areas.json"),"utf8"));
const primaryAreas = [...new Set(areaData.groups.flatMap(g=>g.areas))];
const widerAreas = [...new Set(areaData.widerEnquiryAreas)].filter(a=>!primaryAreas.includes(a));
const k = (name, url, phrases) => ({ name, url, phrases });
const groups = [
  k("kids-family-salon","/kids-haircut-gurgaon",["kids salon","children's salon","kids haircut salon","family salon","baby salon","toddler salon","child friendly salon","kids barber","children hair salon","kids hairdresser","baby haircut salon","boys hair salon","girls hair salon","salon for children","kids beauty salon","kids grooming salon","kidsalonia","kid salonia","kids salonia","kidsalonia kids salon","kids haircut shop","kids saloon"]),
  k("nail-art","/nail-art-gurgaon",["nail art","nail salon","nail studio","nail artist","nail art studio","nail designs","kids nail art","adult nail art","nail paint","nail polish service","gel nail art","chrome nail art","French nail art","glitter nail art","party nail art","bridal nail art","nail design appointment","nailart","KS Nails Studio","KS Nails Studio & Academy","KS nail art","KidSalonia nail art"]),
  k("nail-extensions","/nails",["nail extensions","nail extension","nail extension salon","gel nail extensions","acrylic nail extensions","gel nails","acrylic nails","gel polish","nail extension removal","nail extension refill","nail overlay","gel overlay","nail technician","nail refill","artificial nails","nail extension artist","short nail extensions","long nail extensions","nail extension designs","gel manicure","KS nails extensions","KidSalonia nail extensions"]),
  k("manicure","/manicure-gurgaon",["manicure","manicure salon","manicure service","manicure appointment","kids manicure","adult manicure","hand grooming","hand nail care","gel manicure","French manicure","spa manicure","regular manicure","basic manicure","jelly manicure","crystal jelly manicure","mother daughter manicure","manicure and polish","nail shaping","menicure","manikure","KS Nails manicure","KidSalonia manicure"]),
  k("pedicure","/pedicure-gurgaon",["pedicure","pedicure salon","pedicure service","pedicure appointment","kids pedicure","adult pedicure","foot grooming","foot nail care","gel pedicure","spa pedicure","regular pedicure","basic pedicure","jelly pedicure","crystal jelly pedicure","pedicure and polish","toenail grooming","foot spa","padicure","pedi cure","peddicure","KS Nails pedicure","KidSalonia pedicure"]),
  k("waxing","/waxing-gurgaon",["waxing","waxing service","home waxing","waxing at home","doorstep waxing","ladies waxing","waxing appointment","beauty waxing","full body waxing","half arm waxing","full arm waxing","leg waxing","underarm waxing","face waxing enquiry","home waxing appointment","home waxing service","salon waxing","waxing parlour","wexing","waxing ghar par","KidSalonia waxing","KidSalonia home waxing"]),
  k("home-salon","/family-guides/home-salon-services",["home salon","salon at home","home salon service","home beauty service","doorstep salon","home parlour","beauty parlour at home","home grooming","home salon appointment","home manicure enquiry","home pedicure enquiry","home nail art enquiry","home nail extension enquiry","home facial enquiry","home threading enquiry","home hair styling enquiry","salon ghar par","beauty services at home","at home beauty appointment","home beauty salon","KidSalonia home services","KS Nails home service enquiry"]),
  k("hair-salon","/hair",["hair salon","haircut","hairdresser","hair stylist","family haircut","kids haircut","baby first haircut","toddler haircut","boys haircut","girls haircut","child haircut","children haircut","baby hair cut","hair trim","kids hair styling","kids party hairstyle","hair wash","hair spa","hair care salon","hair salon appointment","kids haircut price","KidSalonia haircut"]),
  k("mundan","/mundan-ceremony-gurgaon",["mundan","baby mundan","mundan ceremony","mundan salon","mundan at salon","mundan at home","home mundan service","onsite mundan","baby mundan at home","child mundan","traditional mundan","first haircut ceremony","baby first haircut ceremony","mundan appointment","mundan booking","mundan service","ghar par mundan","mundan sanskar","mundan sanskar at home","baby mundan salon","KidSalonia mundan","KidSalonia home mundan"]),
  k("beauty-salon","/family-guides/home-salon-services",["beauty salon","beauty parlour","ladies salon","family beauty salon","grooming salon","beauty studio","salon and spa","beauty salon appointment","beauty grooming","threading enquiry","eyebrow threading enquiry","facial enquiry","face care enquiry","beauty service enquiry","women salon","salon for women","spa manicure and pedicure","manicure pedicure salon","nail and beauty salon","beauty parlor","KidSalonia salon","KS Nails Studio Gurgaon"]),
];

const templates = [
  (s,a)=>s+" near "+a,
  (s,a)=>s+" "+a+" Gurgaon",
  (s,a)=>s+" "+a+" Gurugram",
  (s,a)=>s+" in "+a,
  (s,a)=>"book "+s+" near "+a,
  (s,a)=>s+" around "+a,
  (s,a)=>"best "+s+" near "+a,
  (s,a)=>s+" price near "+a,
  (s,a)=>s+" appointment near "+a,
  (s,a)=>s+" near "+a+" today",
  (s,a)=>"nearest "+s+" to "+a,
  (s,a)=>s+" near me "+a,
  (s,a)=>"where to find "+s+" near "+a,
  (s,a)=>s+" booking "+a,
];
const output = resolve(process.argv[2] || resolve(root,".seo-research/Kidsalonia_Local_Keyword_Bank_100000.csv"));
const rel=relative(resolve(root,"public"),output);
if(rel==="" || (!rel.startsWith("..") && !rel.startsWith("/"))) throw Error("Research files must not be written to public/");
const csv = value => '"' + String(value).replace(/"/g,'""') + '"';
const seen=new Set(), rows=["keyword,category,geographic_priority,locality,target_page,verification_status"];
const counts = {"priority_5km_focus_unmeasured":0,"extended_15km_enquiry_unmeasured":0};

function emit(group, areas, tier, limit){
  let added=0;
  // Interleave all areas for each service phrase/template combination so no locality monopolises a category.
  for(const template of templates){
    for(const phrase of group.phrases){
      for(const area of areas){
        if(added===limit) return;
        const text=template(phrase,area).toLowerCase().replace(/\s+/g," ").trim();
        if(seen.has(text)) continue;
        seen.add(text);
        const target = /\bks nails?\b/i.test(phrase) && group.name!=="home-salon" ? "/ks-nails-studio-and-academy" : group.url;
        rows.push([text,group.name,tier,area,"https://www.kidsalonia.com"+target,"generated candidate; search volume and distance not verified"].map(csv).join(","));
        added++;counts[tier]++;
      }
    }
  }
  if(added!==limit) throw Error(group.name+" / "+tier+" generated "+added+" of "+limit);
}

for(const group of groups) emit(group,primaryAreas,"priority_5km_focus_unmeasured",8000);
for(const group of groups) emit(group,widerAreas,"extended_15km_enquiry_unmeasured",2000);
if(seen.size!==100000 || rows.length!==100001) throw Error("Expected exactly 100,000 unique candidate searches");
mkdirSync(dirname(output),{recursive:true});
writeFileSync(output,rows.join("\n")+"\n","utf8");
console.log(JSON.stringify({output,total:seen.size,primaryAreas:primaryAreas.length,widerAreas:widerAreas.length,counts,categories:groups.length},null,2));
