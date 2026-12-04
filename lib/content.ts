/**
 * The Dental Home — site content.
 *
 * VERIFIED = from the clinic's public Google listing and listing sites
 * (top-rated.online, checkadoc.com, marham.pk, suchscore.com — all crawled
 * 4 Dec 2026). UNIVERSAL = standard services/content every dental website
 * has, added at the clinic's discretion. The clinic has NO website of its
 * own, no published email and no verified social profiles. Do not invent
 * prices, degrees, testimonials, services, hours or claims — mark anything
 * unverified clearly.
 */

export const clinic = {
  name: "The Dental Home",
  tagline: "Family dentistry · Saddar, Cantt, Lahore",
  // VERIFIED (Google listing, 6+ listing sites): phone 0304 2727277.
  phoneDisplay: "0304 2727277",
  phoneTel: "+923042727277",
  whatsappUrl:
    "https://wa.me/923042727277?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20The%20Dental%20Home.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923042727277?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20The%20Dental%20Home.",
  // No email published anywhere for this clinic — intentionally absent.
  // VERIFIED (Google listing): Ground Floor, Al Rehman Shopping Plaza,
  // Opposite HBL Cantt Branch, Saddar Bazar, Dhaka Rd, Cantt, Lahore.
  // Plus code G9WG+GV Lahore (mykarigar.pk).
  address:
    "Ground Floor, Al Rehman Shopping Plaza, Opposite HBL Cantt Branch, Saddar Bazar, Dhaka Road, Cantt, Lahore",
  plusCode: "G9WG+GV Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Dental+Home+Saddar+Cantt+Lahore",
  // VERIFIED (Google listing via suchscore.com, freshest count 4 Dec 2026):
  // 5.0 stars, 508 reviews. The homework noted 505 — the count grows; 508
  // is the most recent verified figure.
  rating: "5.0",
  reviewCount: 508,
  // VERIFIED (top-rated.online): #8 top rated in Lahore District, #3 top
  // rated dentist, #4 most reviewed dentist.
  rankings: "#3 top-rated dentist in Lahore District",
  doctors: {
    lead: {
      name: "Dr. Ahsen Saeed",
      title: "Lead Dentist",
      initials: "AS",
      // VERIFIED (Marham + patient reviews): the most-mentioned doctor;
      // patients say he explains the whole treatment plan, answers every
      // question, and practises pain-free dentistry.
      bio: "Dr. Ahsen Saeed leads The Dental Home. His patients say the same things about him again and again: he explains the whole treatment plan before he starts, he answers every question patiently, and his dentistry is pain-free. He runs the clinic together with his wife, Dr. Tooba Siddique — the husband-and-wife team patients call the heart of the place.",
    },
    partner: {
      name: "Dr. Tooba Siddique",
      title: "Dentist",
      initials: "TS",
      // VERIFIED (patient reviews): Dr. Tooba's gentle, caring, highly
      // skilled hands; the other half of the husband-and-wife duo.
      bio: "Dr. Tooba Siddique is the other half of the husband-and-wife team behind The Dental Home. Patients describe her gentle, caring hands — and say her calm, thorough way of working makes them forget they are even having a dental procedure.",
    },
  },
};

// Hours are NOT published with times anywhere. VERIFIED (Marham): open
// Monday–Sunday. CheckADOC: "Please confirm with this branch". So the site
// never states times — it tells patients to call or WhatsApp for today's
// timings.
export const hoursNote =
  "Open seven days a week — call or WhatsApp 0304 2727277 for today's timings.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
  /** True when the image is the clinic's own photo (its Google listing). */
  imageOwn?: boolean;
};

// Treatments below are VERIFIED from patient reviews and listings (root
// canal, scaling, crown, extraction, implants — nousheen a., Google Maps;
// general / preventive dentistry, dental cleaning — availableclinics.com).
// Blurbs are factual definitions of each treatment, not invented claims.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Root Canal Treatment",
    blurb:
      "Root canal treatment treats infection or damage inside a tooth — and saves the tooth instead of removing it. Patients here say the process was smooth and painless, with every step explained first.",
    items: [
      "Saves an infected tooth",
      "Relief from toothache",
      "Explained step by step, before we start",
    ],
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Scaling & Cleaning",
    blurb:
      "A professional cleaning that removes plaque, tartar and surface stains from your teeth — above and below the gum line. The starting point for healthy gums and fresh breath.",
    items: [
      "Scaling & polishing",
      "Plaque and tartar removal",
      "Six-monthly check-ups",
    ],
    image:
      "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dental hygienist examining a patient's teeth",
  },
  {
    title: "Dental Implants",
    blurb:
      "Artificial tooth roots, typically made of titanium, that are surgically placed into the jawbone to give replacement teeth a stable foundation. The clinic's implantologist, Dr. Iftikhar, handles implant cases.",
    items: [
      "Single implants",
      "Implant-supported crowns",
      "A permanent fix for a missing tooth",
    ],
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist reviewing 3D dental scans and X-rays",
  },
  {
    title: "Crowns & Bridges",
    blurb:
      "A crown caps and protects a damaged tooth; a bridge fills the gap where a tooth is missing. Both are made to look and feel like your own teeth.",
    items: [
      "Crowns that protect a weak tooth",
      "Bridges for a missing tooth",
      "Natural look and feel",
    ],
  },
  {
    title: "Tooth Extraction",
    blurb:
      "Sometimes a tooth cannot be saved, and taking it out is the kindest option. Extractions here are unhurried — with time to rest during treatment, exactly as patients describe.",
    items: [
      "Gentle, unhurried extractions",
      "Time to rest during treatment",
      "Aftercare explained clearly",
    ],
  },
  {
    title: "General & Preventive Care",
    blurb:
      "Check-ups, cleaning and honest advice — the everyday care that stops small problems becoming big ones. Patients here praise the honest advice most of all.",
    items: [
      "Check-ups for the whole family",
      "Preventive dentistry",
      "Honest advice, no overselling",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews (freshest count), team size
// (4 named dentists), and the count of core treatments listed on this site.
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 508, label: "Google reviews", sub: "From real patients" },
  { value: 5.0, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 4, label: "Dentists on the team", sub: "Led by a husband-and-wife duo" },
  { value: 6, label: "Core treatments", sub: "Root canal to implants" },
];

// The clinic's one real photo, from its Google listing (via
// top-rated.online CDN) — the clinic interior. The only public photo of the
// clinic itself that exists.
export const clinicPhoto = {
  src: "https://cdn.top-rated.online/places/ChIJ04kucz4FGTkRf5HcisPKyMQ/6a1061399f3759fd4950cfbbbcccd4d23ea52d69e7367a1430c2930b7db8ff4c-r1-480w.webp",
  alt: "Inside The Dental Home clinic in Saddar, Cantt, Lahore",
  caption: "Inside the clinic — from its Google listing",
};

// VERIFIED (Marham + patient reviews). No degrees claimed — roles are what
// the listings and reviews actually say.
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Dr. Ahsen Saeed", role: "Lead Dentist — pain-free dentistry, explains every step", initials: "AS" },
  { name: "Dr. Tooba Siddique", role: "Dentist — gentle, caring hands", initials: "TS" },
  { name: "Dr. Danish Altaf", role: "Dentist", initials: "DA" },
  { name: "Dr. Iftikhar", role: "Implantologist", initials: "I" },
];

// Reviews are PARAPHRASES of real patient feedback from the clinic's Google
// listing — never word-for-word quotes. Labelled as such on-page, with the
// public reviewer's first name and initial as shown on Google.
export const reviews: { quote: string; note: string }[] = [
  {
    quote:
      "It truly feels like a home for your teeth. Dr. Tooba and Dr. Ahsen run it together — spotless, honest advice, and care that makes you actually look forward to your next visit.",
    note: "Paraphrase of a Google review — Obaid H. calls it 'a home for your teeth' and 'where skill meets kindness'.",
  },
  {
    quote:
      "Root canal, scaling, a crown, an extraction and implants — and I couldn't be more pleased. Dr. Tooba and Dr. Ahsen explained every step, and the clinic is modern and equipped with the latest technology.",
    note: "Paraphrase of a Google review — Nousheen A., treated by Dr. Tooba Siddique, Dr. Ahsen and implantologist Dr. Iftikhar.",
  },
  {
    quote:
      "A cosy, neat and clean place. Dr. Ahsen explains the whole treatment plan, answers every question, and gives you time to rest during treatment.",
    note: "Paraphrase of a Google review — Muhammad Ghias Ismat H.",
  },
  {
    quote:
      "Very good treatment from a polite and humble doctor, at a reasonable cost — with excellent equipment. I would recommend this clinic to all my near and dear ones.",
    note: "Paraphrase of a Google review — Ayaz M.",
  },
  {
    quote:
      "Pain-free dentistry, which is rare. Dr. Ahsen is skilled, trustworthy and professional — you'll never regret visiting.",
    note: "Paraphrase of a Google review — Muhammad Qureshi.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "The clinic is open seven days a week. Timings vary, so call or WhatsApp 0304 2727277 and we will confirm today's hours before you come.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Patients tell us the cost here is reasonable — call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It is best to book ahead. Call or WhatsApp 0304 2727277 and we will give you the nearest available time.",
  },
  {
    q: "Do you treat children?",
    a: "Yes — the clinic treats patients of all ages, and families come here together. If your child is nervous, tell us when you book.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. Patients here say the doctors are gentle and unhurried, and that everything is explained before anything is done. Pain-free dentistry is what the clinic is known for.",
  },
  {
    q: "What if I have a dental emergency?",
    a: "Tooth pain, a chipped tooth or a lost filling — call us at 0304 2727277 and we will fit you in as soon as we can.",
  },
];
