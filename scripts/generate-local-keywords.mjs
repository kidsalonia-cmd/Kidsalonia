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
  k("waxing-specific","/waxing-gurgaon",["full body waxing at home","full arms waxing at home","half arms waxing at home","full legs waxing at home","half legs waxing at home","underarms waxing at home","arms legs underarms waxing package","ladies full body waxing price","upper lip waxing enquiry","chin waxing enquiry","side face waxing enquiry","back waxing enquiry","stomach waxing enquiry","honey wax enquiry","chocolate wax enquiry","rica wax enquiry","roll on wax enquiry","hard wax enquiry","stripless wax enquiry","sensitive skin waxing enquiry","female beautician waxing at home","doorstep waxing for women","home parlour waxing","waxing before wedding","same day waxing availability","waxing ghar pe","waxing ghar par ladies","home waxing package price","KS Nails waxing enquiry","KidSalonia full body waxing"]),
  k("face-painting-events","/face-painting-gurgaon",["face painting artist","face painter for birthday party","kids face painting party","face painting counter","face painting stall","face painter for kids party","face painting artist at home","face painting for school carnival","face painter for society event","face painting at clubhouse","face painting for corporate family day","face painting at wedding","face painting for festival","birthday party face painter","kids party face paint","face painting for themed party","face painting artist booking","face painting artist price","childrens face painting","face painter for house party","face painting for children event","face painting booth rental enquiry","Kidsalonia face painting","KS Nails face painting","face paint activity for birthday","face painting for apartment event"]),
  k("kids-nail-art-events","/kids-nail-art-party-gurgaon",["kids nail art birthday party","kids nail art at home birthday","nail painting party for kids","kids manicure party","mini manicure birthday party","kids pamper party","kids nail art counter","nail art stall for kids event","nail artist for birthday party","nail painting artist for birthday","girls birthday nail art station","nail art for childrens party","kids nail salon birthday party","kids nail art at clubhouse","kids nail art society event","kids nail art school carnival","nail art for kids at wedding","kids nail painting party price","nail art party booking for kids","mother daughter nail art party","kids nail polish party","kids spa party enquiry","kids nail art event artist","Kidsalonia birthday nail art","KS Nails birthday nail art","nail art kids birthday package enquiry"]),
  k("party-combo-events","/face-painting-gurgaon",["face painting and nail art birthday","kids face paint and nail art","face painting nail art party package","birthday kids activity counter","face painting and kids nails at home","nail art and face painting stall","face painting nail art society event","face painting nail art birthday artist","kids pamper and face painting party","kids creative activity booth","face painting and nail art school fair","face paint and manicure kids party","kids nail painting and face painting","face paint nail art clubhouse event","children birthday activity artist","face painting and nail art corporate family day","party nail art and face paint quote","kids party beauty activity station","face painting nail art wedding kids","birthday party activity salon","kids nail art face painting artist near me","Kidsalonia face painting and nail art","KS Nails face paint nail art","kids party at home nail art face paint","festival nail art and face painting","kids salon party activities"]),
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
const output = resolve(process.argv[2] || resolve(root,".seo-research/Kidsalonia_Local_Keyword_Bank_140000.csv"));
const rel=relative(resolve(root,"public"),output);
if(rel==="" || (!rel.startsWith("..") && !rel.startsWith("/"))) throw Error("Research files must not be written to public/");
const csv = value => '"' + String(value).replace(/"/g,'""') + '"';
const seen=new Set(), rows=["keyword,category,geographic_priority,locality,target_page,verification_status"];
const counts = {"priority_5km_focus_unmeasured":0,"extended_20km_enquiry_unmeasured":0};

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
        const target = /\bks nails?\b/i.test(phrase) && ["nail-art","nail-extensions","manicure","pedicure","beauty-salon"].includes(group.name) ? "/ks-nails-studio-and-academy" : group.url;
        rows.push([text,group.name,tier,area,"https://www.kidsalonia.com"+target,"generated candidate; search volume and distance not verified"].map(csv).join(","));
        added++;counts[tier]++;
      }
    }
  }
  if(added!==limit) throw Error(group.name+" / "+tier+" generated "+added+" of "+limit);
}

for(const group of groups) emit(group,primaryAreas,"priority_5km_focus_unmeasured",8000);
for(const group of groups) emit(group,widerAreas,"extended_20km_enquiry_unmeasured",2000);
if(seen.size!==groups.length*10000 || rows.length!==groups.length*10000+1) throw Error("Unexpected candidate count");
mkdirSync(dirname(output),{recursive:true});
writeFileSync(output,rows.join("\n")+"\n","utf8");
console.log(JSON.stringify({output,total:seen.size,primaryAreas:primaryAreas.length,widerAreas:widerAreas.length,counts,categories:groups.length},null,2));
