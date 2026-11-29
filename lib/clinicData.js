export const SERVICES = [
  { id: "checkup", category: "General", icon: "star", img: "clinic2", name: "Check-up and cleaning", text: "Full exam, digital X-ray if needed, scale and polish.", long: "A calm 45 minute visit. We check teeth, gums and bite, take X-rays only when they help, clean away plaque and tartar, and give you a written plan.", duration: "45 min", priceFrom: 500 },
  { id: "fillings", category: "General", icon: "star", img: "tools1", name: "Tooth-coloured fillings", text: "Natural-looking composite that matches your tooth.", long: "We remove decay, rebuild the tooth with a bonded composite and polish it so you cannot tell where it was. Numbing is gentle and quick.", duration: "40 min", priceFrom: 700 },
  { id: "gums", category: "General", icon: "star", img: "patient5", name: "Gum care", text: "Deep cleaning and treatment for bleeding or swollen gums.", long: "Healthy gums hold teeth in place. We treat gum disease with a deep clean, home-care coaching and follow-up visits.", duration: "60 min", priceFrom: 1200 },
  { id: "whitening", category: "Cosmetic", icon: "sun", img: "smile1", name: "Whitening", text: "In-clinic LED whitening with a take-home touch-up kit.", long: "Up to eight shades brighter in one visit. We protect your gums, use a desensitising gel and send you home with trays for top-ups.", duration: "75 min", priceFrom: 2800 },
  { id: "veneers", category: "Cosmetic", icon: "sun", img: "smile2", name: "Porcelain veneers", text: "Thin porcelain shells for a smoother, straighter smile.", long: "We plan your new smile with a digital preview, then prepare and fit custom porcelain veneers over two visits.", duration: "2 visits", priceFrom: 6500 },
  { id: "bonding", category: "Cosmetic", icon: "sun", img: "smile3", name: "Cosmetic bonding", text: "Fix chips and small gaps in a single visit.", long: "Tooth-coloured resin is shaped by hand to close gaps and repair edges. No drilling in most cases.", duration: "45 min", priceFrom: 1500 },
  { id: "braces", category: "Orthodontics", icon: "braces", img: "patient1", name: "Braces", text: "Metal and ceramic braces with monthly adjustments included.", long: "A full orthodontic plan with scans, records and monthly visits. Retainers are included at the end of treatment.", duration: "12 to 24 months", priceFrom: 18000 },
  { id: "aligners", category: "Orthodontics", icon: "braces", img: "patient2", name: "Clear aligners", text: "Nearly invisible trays, changed every two weeks.", long: "We scan your teeth, show you the final result on screen and order your trays. Review visits every six weeks.", duration: "6 to 14 months", priceFrom: 24000 },
  { id: "implants", category: "Restorative", icon: "implant", img: "clinic3", name: "Dental implants", text: "Titanium implants with a 10 year warranty on the fixture.", long: "A permanent replacement for a missing tooth. We plan with a 3D scan, place the implant and fit a custom crown after healing.", duration: "3 visits", priceFrom: 14000 },
  { id: "crowns", category: "Restorative", icon: "root", img: "tools3", name: "Crowns and bridges", text: "Strong ceramic restorations made to match your teeth.", long: "Ceramic crowns protect weak teeth and bridges close gaps. Digital impressions mean no messy trays.", duration: "2 visits", priceFrom: 4500 },
  { id: "rootcanal", category: "Restorative", icon: "root", img: "tools2", name: "Root canal", text: "Gentle, single-visit treatment using a microscope.", long: "We clean and seal the inside of the tooth under a microscope so the tooth can stay in your mouth for years.", duration: "60 to 90 min", priceFrom: 2500 },
  { id: "kids", category: "Children", icon: "kid", img: "patient4", name: "Children's dentistry", text: "Playful first visits, sealants and fluoride care.", long: "We start with a ride in the chair and a look at the tools. Sealants and fluoride protect young teeth, and every child leaves with a sticker.", duration: "30 min", priceFrom: 400 },
];
export const CATEGORIES = ["All", "General", "Cosmetic", "Orthodontics", "Restorative", "Children"];
export const DOCTORS = [
  { img: "team1", initials: "AS", role: "Orthodontist", name: "Dr. Amira Sample", bio: "Fifteen years straightening teeth for teens and adults. Special interest in clear aligners. Speaks Arabic, English and French." },
  { img: "team5", initials: "MD", role: "Implants and surgery", name: "Dr. Mahmoud Demo", bio: "Has placed more than 2,000 implants. Believes the best surgery is the one explained twice beforehand." },
  { img: "team2", initials: "LE", role: "Paediatric dentist", name: "Dr. Laila Example", bio: "Makes the chair feel like a playground. Kids leave with a sticker, parents leave with a plan." },
  { img: "team3", initials: "KN", role: "Cosmetic dentist", name: "Dr. Karim Nour", bio: "Designs smiles with a digital preview first, so you know the result before you start." },
  { img: "team4", initials: "YH", role: "Endodontist", name: "Dr. Youssef Hany", bio: "Root canal specialist who works under a microscope. Most treatments finish in a single visit." },
  { img: "team6", initials: "SM", role: "General dentist", name: "Dr. Samir Mourad", bio: "Your first call for check-ups, fillings and gum care. Known for taking time to explain." },
];
export const FAQ = [
  { q: "Does whitening hurt?", a: "Some people feel mild sensitivity for a day. We use a desensitising gel to keep it comfortable." },
  { q: "Can I pay in instalments?", a: "Yes. For treatments over EGP 5,000 we offer a 6 month plan with no interest." },
  { q: "How often should I visit?", a: "Every six months for most adults, more often if your gums need extra care." },
  { q: "Do you treat anxious patients?", a: "Every day. Tell us at booking and we will give you extra time and go at your pace." },
  { q: "Do you accept insurance?", a: "We work directly with the insurers listed on our pricing page and give you paperwork for the rest." },
  { q: "What if I have a dental emergency?", a: "Call us. We keep same-day slots free for toothache and broken teeth." },
  { q: "Is the first visit free?", a: "The first consultation for braces and aligners is free. Check-ups are charged at the listed price." },
];
export const STEPS = [
  { title: "Book online", text: "Pick a time. We confirm by WhatsApp." },
  { title: "Meet your doctor", text: "We listen first, then examine." },
  { title: "Get a clear plan", text: "Written prices before any treatment." },
  { title: "Feel looked after", text: "We call the next day to check in." },
];
export const STATS = [["12 yrs", "in Maadi"], ["6,000+", "patients"], ["6", "specialist doctors"], ["0", "hidden fees"]];
export const REVIEWS = [
  { name: "Heba M.", service: "Clear aligners", text: "The preview of my final smile sold me. Fourteen months later it looks exactly like it. The team called to check on me after every visit." },
  { name: "Tamer K.", service: "Root canal", text: "I was dreading it. Dr. Youssef explained every step, and I was out in an hour with no pain at all." },
  { name: "Rana S.", service: "Children's dentistry", text: "My daughter asks when she can go back. That says everything." },
  { name: "Ahmed F.", service: "Implant", text: "Clear price in writing before I started, and it never changed. Healing was easier than I feared." },
  { name: "Nadine W.", service: "Whitening", text: "Brighter in one visit and no sensitivity afterwards. The take-home kit keeps it fresh." },
  { name: "Mostafa E.", service: "Check-up", text: "On time, calm, clean. The kind of dentist you stop dreading." },
];
export const PACKAGES = [
  { name: "Fresh start", price: 900, items: ["Check-up and X-ray", "Scale and polish", "Written treatment plan"] },
  { name: "Bright smile", price: 3400, items: ["Check-up and cleaning", "In-clinic whitening", "Take-home touch-up kit"], featured: true },
  { name: "Family of four", price: 1800, items: ["Four check-ups", "Fluoride for children", "Priority booking"] },
];
export const INSURERS = ["Misr Health", "Delta Care", "Nile Medical", "Horizon Cover", "Alpha Benefits", "Cairo Shield"];
export const HOURS = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];
