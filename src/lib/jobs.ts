export const categories = [
  "Retail",
  "Hospitality",
  "Sales",
  "Healthcare support",
  "Office admin",
  "Technology",
  "Construction",
] as const;

export type Category = (typeof categories)[number];

/** Keys are schema.org JobPosting `employmentType` values. */
export const employmentTypes = {
  FULL_TIME: "Full-time",
  PART_TIME: "Part-time",
  CONTRACTOR: "Contract",
  INTERN: "Internship",
} as const;

export type EmploymentType = keyof typeof employmentTypes;

export const workModes = {
  ON_SITE: "On-site",
  HYBRID: "Hybrid",
  REMOTE: "Remote",
} as const;

export type WorkMode = keyof typeof workModes;

/** Filter buckets from the Figma Filters panel; a job matches when its range overlaps the bucket. */
export const experienceBuckets = {
  FRESHER: { label: "Fresher", min: 0, max: 0 },
  "1_3": { label: "1–3 yrs", min: 1, max: 3 },
  "3_5": { label: "3–5 yrs", min: 3, max: 5 },
  "5_PLUS": { label: "5+ yrs", min: 5, max: 99 },
} as const;

export type ExperienceBucket = keyof typeof experienceBuckets;

/** Seeker-facing listing state. Only `live` accepts applications. */
export type JobStatus = "live" | "paused" | "closed" | "expired";

export type ListingSample = Exclude<JobStatus, "live">;

/** All relative dates in the sample data ("Posted 2d ago") are measured from this day. */
export const SAMPLE_TODAY = process.env.NEXT_PUBLIC_DEMO_DAY ?? new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());

export type City = {
  slug: string;
  name: string;
  region: string;
  country: string;
  center: [number, number];
};

export type Company = {
  slug: string;
  name: string;
  category: Category;
  area: string;
  streetAddress: string;
  postalCode: string;
  position: [number, number];
  citySlug: string;
  verified: boolean;
  /** Number of placeholder photos in the gallery header. */
  photoCount: number;
};

export type Job = {
  slug: string;
  title: string;
  category: Category;
  employmentType: EmploymentType;
  workMode: WorkMode;
  experience: { min: number; max: number };
  salary: { min: number; max: number; currency: "INR"; unit: "MONTH" };
  salaryDisclosed: boolean;
  datePosted: string;
  validThrough: string;
  status: JobStatus;
  applicants: number;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  skillNotes: string[];
  education: string;
  benefits: string[];
  /** Cross-module id, for example AR-001. */
  code?: string;
  /** Marks the one paused, closed, or expired listing used as a direct-link sample. */
  listingSample?: ListingSample;
  company: Company;
  city: City;
};

export const cities: City[] = [
  {
    slug: "raipur",
    name: "Raipur",
    region: "Chhattisgarh",
    country: "IN",
    center: [21.2465, 81.6505],
  },
];

type JobOptions = {
  experience?: [number, number];
  mode?: WorkMode;
  salaryHidden?: boolean;
  status?: ListingSample;
  /** Days from SAMPLE_TODAY until applications close, for "Expiring soon" samples. */
  expiresIn?: number;
  postedOn?: string;
  applicants?: number;
  code?: string;
  slug?: string;
  summary?: string;
  skills?: string[];
  responsibilities?: string[];
  requirements?: string[];
  listingSample?: ListingSample;
};

type JobSeed = [title: string, type: EmploymentType, min: number, max: number, options?: JobOptions];

type CompanySeed = Omit<Company, "citySlug" | "verified" | "photoCount"> & {
  verified?: boolean;
  jobs: JobSeed[];
};

const companySeeds: CompanySeed[] = [
  {
    slug: "magneto-retail",
    name: "Magneto Retail",
    category: "Retail",
    area: "Sector 3, Pachpedi Naka",
    streetAddress: "GE Road, Sector 3",
    postalCode: "492001",
    position: [21.2607, 81.603],
    jobs: [
      ["Retail Sales Associate", "FULL_TIME", 14000, 18000],
      ["Cashier", "FULL_TIME", 13000, 16000],
      ["Visual Merchandiser", "FULL_TIME", 18000, 24000, { experience: [1, 3], salaryHidden: true }],
      ["Store Inventory Executive", "FULL_TIME", 15000, 19000],
    ],
  },
  {
    slug: "urban-bites-cafe",
    name: "Urban Bites Café",
    category: "Hospitality",
    area: "Devendra Nagar",
    streetAddress: "Sector 2",
    postalCode: "492004",
    position: [21.2632, 81.6211],
    jobs: [
      ["Barista", "FULL_TIME", 12000, 16000, { expiresIn: 5 }],
      ["Kitchen Helper", "PART_TIME", 9000, 12000, { experience: [0, 0] }],
    ],
  },
  {
    slug: "ghatarani-resort",
    name: "Ghatarani Resort",
    category: "Hospitality",
    area: "Moti Bagh",
    streetAddress: "Near Moti Bagh Chowk",
    postalCode: "492001",
    position: [21.2441, 81.6088],
    jobs: [["Front Office Executive", "FULL_TIME", 18000, 24000, { experience: [1, 3], salaryHidden: true }]],
  },
  {
    slug: "raipur-tech-hub",
    name: "Raipur Tech Hub",
    category: "Technology",
    area: "Anupam Nagar",
    streetAddress: "Main Road",
    postalCode: "492007",
    position: [21.2624, 81.6629],
    jobs: [
      ["Junior Frontend Developer", "FULL_TIME", 25000, 40000, { experience: [0, 2], mode: "HYBRID" }],
      ["IT Support Technician", "FULL_TIME", 18000, 25000],
      ["QA Tester", "FULL_TIME", 20000, 30000, { experience: [1, 3], mode: "REMOTE" }],
      ["Android Developer", "FULL_TIME", 35000, 55000, { experience: [3, 5], mode: "HYBRID" }],
      ["UI Designer", "CONTRACTOR", 25000, 40000, { experience: [1, 3], mode: "REMOTE", salaryHidden: true }],
      ["Technical Support Intern", "INTERN", 8000, 10000, { experience: [0, 0] }],
    ],
  },
  {
    slug: "nds-cafe",
    name: "NDS Café",
    category: "Hospitality",
    area: "Gayatri Nagar",
    streetAddress: "Near Gayatri Mandir",
    postalCode: "492006",
    position: [21.2424, 81.676],
    jobs: [
      ["Waiter / Waitress", "FULL_TIME", 11000, 14000],
      ["Line Cook", "FULL_TIME", 15000, 20000],
      ["Café Shift Supervisor", "FULL_TIME", 20000, 26000],
    ],
  },
  {
    slug: "amuseorama",
    name: "AmuseoRama",
    category: "Hospitality",
    area: "Shastri Market",
    streetAddress: "Jail Road, near Shastri Market",
    postalCode: "492001",
    position: [21.2309, 81.6249],
    jobs: [
      ["Ticketing Executive", "PART_TIME", 10000, 13000],
      ["Guest Experience Associate", "FULL_TIME", 13000, 17000],
    ],
  },
  {
    slug: "shree-shyam-mart",
    name: "Shree Shyam Mart",
    category: "Retail",
    area: "Avanti Vihar",
    streetAddress: "Sector 1",
    postalCode: "492006",
    position: [21.2292, 81.6842],
    jobs: [
      ["Store Manager", "FULL_TIME", 28000, 35000, { experience: [5, 8] }],
      ["Billing Executive", "FULL_TIME", 13000, 16000],
      ["Stock Associate", "FULL_TIME", 12000, 15000, { expiresIn: 4 }],
      ["Delivery Partner", "CONTRACTOR", 10000, 15000, { experience: [0, 0] }],
      ["Customer Service Associate", "FULL_TIME", 13000, 17000],
    ],
  },
  {
    slug: "patanjali-wellness",
    name: "Patanjali Wellness",
    category: "Healthcare support",
    area: "Bhawna Nagar",
    streetAddress: "Main Road",
    postalCode: "492007",
    position: [21.254, 81.6873],
    jobs: [
      ["Wellness Centre Receptionist", "FULL_TIME", 13000, 17000],
      ["Ayurvedic Therapy Assistant", "FULL_TIME", 15000, 20000],
    ],
  },
  {
    slug: "lakeside-pharmacy",
    name: "Lakeside Pharmacy",
    category: "Healthcare support",
    area: "Pandri",
    streetAddress: "Main Road",
    postalCode: "492004",
    position: [21.2541, 81.6455],
    jobs: [
      ["Pharmacy Assistant", "FULL_TIME", 14000, 18000],
      ["Lab Sample Collector", "FULL_TIME", 13000, 17000],
      ["Night Shift Pharmacist", "FULL_TIME", 25000, 32000, { experience: [3, 5], status: "closed", listingSample: "closed" }],
      ["Patient Care Attendant", "FULL_TIME", 12000, 16000],
    ],
  },
  {
    slug: "swift-couriers",
    name: "Swift Couriers",
    category: "Office admin",
    verified: false,
    area: "Pandri",
    streetAddress: "Lodhipara Chowk",
    postalCode: "492004",
    position: [21.253, 81.6471],
    jobs: [
      ["Office Assistant", "FULL_TIME", 13000, 16000],
      ["Dispatch Coordinator", "CONTRACTOR", 16000, 21000],
      ["Accounts Assistant", "FULL_TIME", 18000, 24000],
    ],
  },
  {
    slug: "cg-mobile-point",
    name: "CG Mobile Point",
    category: "Sales",
    area: "Pandri",
    streetAddress: "Mobile Market",
    postalCode: "492004",
    position: [21.2547, 81.6469],
    jobs: [
      ["Mobile Sales Executive", "FULL_TIME", 14000, 20000],
      ["Field Sales Executive", "FULL_TIME", 16000, 22000],
      ["Telecaller", "PART_TIME", 9000, 12000],
    ],
  },
  {
    slug: "sunrise-care-clinic",
    name: "Sunrise Care Clinic",
    category: "Healthcare support",
    area: "Shankar Nagar",
    streetAddress: "Near Shankar Nagar Chowk",
    postalCode: "492007",
    position: [21.2499, 81.6603],
    jobs: [],
  },
  {
    slug: "raipur-builder",
    name: "Raipur Builder Pvt. Ltd.",
    category: "Construction",
    area: "Shankar Nagar",
    streetAddress: "Plot 14, Shankar Nagar Main Road",
    postalCode: "492007",
    position: [21.2512, 81.6588],
    jobs: [
      ["Site Supervisor", "FULL_TIME", 18000, 24000, { experience: [1, 3], expiresIn: 4 }],
      [
        "Site Engineer",
        "FULL_TIME",
        25000,
        35000,
        {
          experience: [2, 5],
          code: "AR-001",
          postedOn: "2026-10-31",
          applicants: 2,
          expiresIn: 21,
          slug: "site-engineer",
          summary:
            "Raipur Builder Pvt. Ltd. is hiring a Site Engineer in Raipur, Chhattisgarh. You'll supervise residential construction, coordinate contractors, and keep daily work aligned with the drawings, quality checks and safety standards.",
          skills: ["Site supervision", "AutoCAD", "Quantity estimation", "BOQ preparation", "Safety compliance"],
          responsibilities: [
            "Supervise residential construction on active sites in Raipur",
            "Coordinate contractors and track daily progress against the drawings",
            "Check quality and safety before the next stage of work",
            "Report site issues to the project lead the same day",
          ],
          requirements: [
            "2–5 years of site engineering experience",
            "Comfortable with AutoCAD drawings, BOQs and quantity estimation",
            "Willing to work on active construction sites",
          ],
        },
      ],
      [
        "Site Accountant",
        "FULL_TIME",
        20000,
        28000,
        {
          experience: [1, 3],
          status: "paused",
          listingSample: "paused",
          code: "AR-006",
          slug: "site-accountant",
          summary:
            "Site billing and contractor payments for Raipur Builder Pvt. Ltd. in Raipur. The employer has paused this listing, so it is not accepting applications.",
          skills: ["Tally", "Site billing", "MS Excel"],
        },
      ],
    ],
  },
  {
    slug: "pandri-textiles",
    name: "Pandri Textiles",
    category: "Retail",
    area: "Pandri",
    streetAddress: "Cloth Market",
    postalCode: "492004",
    position: [21.2527, 81.6451],
    jobs: [
      ["Saree Sales Associate", "FULL_TIME", 13000, 17000],
      ["Tailoring Assistant", "PART_TIME", 9000, 12000, { status: "expired", listingSample: "expired" }],
    ],
  },
];

const categoryCopy: Record<Category, { pitch: string; responsibilities: string[]; requirements: string[] }> = {
  Retail: {
    pitch: "You'll be the friendly face on the shop floor, helping walk-in customers find what they need and keeping the store ready for the next rush.",
    responsibilities: [
      "Greet customers, understand what they're looking for and recommend products",
      "Keep shelves stocked, priced and tidy throughout the shift",
      "Handle billing, returns and exchanges accurately",
      "Help with weekly stock counts and new arrivals",
    ],
    requirements: [
      "Comfortable speaking Hindi; basic English is a plus",
      "Class 12 pass or equivalent",
      "Able to stand for long shifts and work weekends during festive season",
    ],
  },
  Hospitality: {
    pitch: "Join a busy team that takes pride in quick, warm service and a spotless space for every guest.",
    responsibilities: [
      "Welcome guests and look after them from arrival to departure",
      "Follow hygiene and food-safety standards on every shift",
      "Coordinate with the kitchen and front desk to keep service moving",
      "Handle feedback calmly and escalate issues to the shift lead",
    ],
    requirements: [
      "A positive attitude and good communication in Hindi",
      "Previous hospitality experience is helpful but not required",
      "Flexible with early, late and weekend shifts",
    ],
  },
  Sales: {
    pitch: "Help people in your neighbourhood pick the right product, and earn incentives on top of your fixed salary for every sale you close.",
    responsibilities: [
      "Explain products, plans and offers clearly to walk-in and phone customers",
      "Follow up on leads and keep the daily sales register updated",
      "Meet monthly targets with support from the store manager",
      "Keep demo units and display areas in top condition",
    ],
    requirements: [
      "Confident, persuasive communication in Hindi",
      "Basic smartphone and WhatsApp skills",
      "Two-wheeler and licence preferred for field roles",
    ],
  },
  "Healthcare support": {
    pitch: "Support patients and customers with care and accuracy in a clean, well-run facility.",
    responsibilities: [
      "Assist patients and customers with empathy and patience",
      "Maintain accurate records, prescriptions and appointment logs",
      "Follow hygiene, safety and handling protocols at all times",
      "Coordinate with doctors, pharmacists or therapists on duty",
    ],
    requirements: [
      "Relevant certificate or diploma for clinical roles",
      "Attention to detail and a calm manner",
      "Willing to work rotational shifts",
    ],
  },
  "Office admin": {
    pitch: "Keep a growing local business running smoothly behind the scenes.",
    responsibilities: [
      "Manage daily paperwork, filing and data entry",
      "Coordinate pickups, deliveries and vendor calls",
      "Maintain registers in Excel or Tally",
      "Support the manager with scheduling and reports",
    ],
    requirements: [
      "Graduate in any discipline, or Class 12 with relevant experience",
      "Working knowledge of MS Office; Tally is a plus",
      "Organised, punctual and good on the phone",
    ],
  },
  Construction: {
    pitch: "Coordinate residential construction projects in Raipur.",
    responsibilities: ["Track daily site progress", "Coordinate with contractors and suppliers"],
    requirements: ["Experience on construction projects", "Clear communication and record keeping"],
  },
  Technology: {
    pitch: "Work on products used by thousands of people across Chhattisgarh, with mentoring from a small senior team.",
    responsibilities: [
      "Build, test and ship features with the product team",
      "Fix bugs reported by customers and the support desk",
      "Document your work and share it in weekly reviews",
      "Learn and apply good practices for quality and security",
    ],
    requirements: [
      "Portfolio, GitHub profile or college projects that show your skills",
      "Comfortable reading English documentation",
      "Freshers with strong fundamentals are welcome",
    ],
  },
};

const categoryExtras: Record<
  Category,
  { skills: string[]; skillNotes: string[]; education: string; benefits: string[] }
> = {
  Retail: {
    skills: ["Customer service", "Billing / POS", "Basic computer", "Hindi", "English"],
    skillNotes: ["Good communication skills", "Comfortable standing for long shifts"],
    education: "Class 12 pass (required) · Graduate (preferred)",
    benefits: ["Monthly incentives", "Staff discount", "Paid weekly off"],
  },
  Hospitality: {
    skills: ["Guest service", "Food safety", "Teamwork", "Hindi"],
    skillNotes: ["Calm under pressure during rush hours", "Neat and well groomed"],
    education: "Class 10 pass (required) · Hotel management diploma (preferred)",
    benefits: ["Free meals on shift", "Tips shared weekly", "Paid weekly off"],
  },
  Sales: {
    skills: ["Negotiation", "Product demos", "WhatsApp", "Hindi"],
    skillNotes: ["Comfortable meeting targets", "Friendly and persuasive"],
    education: "Class 12 pass (required)",
    benefits: ["Sales incentives", "Travel allowance", "Paid weekly off"],
  },
  "Healthcare support": {
    skills: ["Patient care", "Record keeping", "Hygiene protocols", "Hindi"],
    skillNotes: ["Empathetic with patients", "Careful with medicines and samples"],
    education: "Relevant certificate or diploma (required for clinical roles)",
    benefits: ["Health cover", "Shift allowance", "Paid weekly off"],
  },
  "Office admin": {
    skills: ["MS Excel", "Tally", "Data entry", "Phone etiquette"],
    skillNotes: ["Organised and punctual", "Clear written Hindi and English"],
    education: "Graduate in any discipline (preferred)",
    benefits: ["Fixed day shift", "Provident fund", "Paid weekly off"],
  },
  Construction: {
    skills: ["Site supervision", "Quantity estimation", "Safety compliance"],
    skillNotes: ["Able to read site plans and maintain progress records"],
    education: "Diploma or degree in civil engineering preferred",
    benefits: ["Paid weekly off"],
  },
  Technology: {
    skills: ["JavaScript", "Git", "Problem solving", "English"],
    skillNotes: ["Comfortable reading documentation", "Willing to learn new tools"],
    education: "B.Tech / BCA / MCA or an equivalent portfolio",
    benefits: ["Laptop provided", "Learning budget", "Flexible hours"],
  },
};

const defaultExperience: [number, number][] = [
  [0, 2],
  [0, 0],
  [1, 3],
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const addDays = (isoDate: string, days: number) => {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

const raipur = cities[0];

export const companies: Company[] = companySeeds.map((seed) => ({
  slug: seed.slug,
  name: seed.name,
  category: seed.category,
  area: seed.area,
  streetAddress: seed.streetAddress,
  postalCode: seed.postalCode,
  position: seed.position,
  citySlug: raipur.slug,
  verified: seed.verified ?? true,
  photoCount: 8,
}));

export const jobs: Job[] = companySeeds.flatMap((seed, companyIndex) => {
  const company = companies[companyIndex];
  const copy = categoryCopy[seed.category];
  const extras = categoryExtras[seed.category];
  return seed.jobs.map(([title, employmentType, min, max, options = {}], jobIndex) => {
    const datePosted = options.postedOn ?? addDays(SAMPLE_TODAY, ((companyIndex * 3 + jobIndex * 2) % 14) - 14);
    const [expMin, expMax] = options.experience ?? defaultExperience[(companyIndex + jobIndex) % defaultExperience.length];
    const status = options.status ?? "live";
    return {
      slug: options.slug ?? `${slugify(title)}-${company.slug}`,
      title,
      category: seed.category,
      employmentType,
      workMode: options.mode ?? "ON_SITE",
      experience: { min: expMin, max: expMax },
      salary: { min, max, currency: "INR" as const, unit: "MONTH" as const },
      salaryDisclosed: !options.salaryHidden,
      datePosted,
      validThrough:
        status === "expired"
          ? addDays(SAMPLE_TODAY, -2)
          : options.expiresIn !== undefined
            ? addDays(SAMPLE_TODAY, options.expiresIn)
            : addDays(datePosted, 31),
      status,
      applicants: options.applicants ?? (((companyIndex * 7 + jobIndex * 5) % 28) + 3),
      summary: options.summary ?? `${company.name} is hiring a ${title} at its ${company.area} location in ${raipur.name}. ${copy.pitch}`,
      responsibilities: options.responsibilities ?? copy.responsibilities,
      requirements: options.requirements ?? copy.requirements,
      ...extras,
      skills: options.skills ?? extras.skills,
      ...(options.code ? { code: options.code } : {}),
      ...(options.listingSample ? { listingSample: options.listingSample } : {}),
      company,
      city: raipur,
    };
  });
});

export const jobPath = (job: Pick<Job, "slug" | "city">) => `/jobs/${job.city.slug}/${job.slug}`;

export const LISTING_STATUS_LABEL: Record<JobStatus, string> = {
  live: "Live",
  paused: "Paused",
  closed: "Closed",
  expired: "Expired",
};

/** Banner copy for listings that do not accept applications. */
export function unavailableMessage(status: JobStatus): string | null {
  switch (status) {
    case "paused":
      return "This job is currently paused by the employer.";
    case "closed":
      return "This job is closed and no longer accepting applications.";
    case "expired":
      return "This job listing has expired.";
    default:
      return null;
  }
}

export const jobTitleWithCode = (job: Pick<Job, "title" | "code">) => (job.code ? `${job.title} (${job.code})` : job.title);

const jobKey = (job: Pick<Job, "slug" | "code">, key: string) =>
  job.slug === key || job.code?.toLowerCase() === key.toLowerCase();

export function jobByKey(list: readonly Job[], key: string) {
  return list.find((job) => jobKey(job, key)) ?? null;
}

function requiredJob(predicate: (job: Job) => boolean, label: string) {
  const job = jobs.find(predicate);
  if (!job) throw new Error(label);
  return job;
}

/** Shared demo role: Site Engineer (AR-001) at Raipur Builder Pvt. Ltd. */
export const sharedDemoJob = requiredJob((job) => job.code === "AR-001", "Missing Site Engineer (AR-001)");

/** Direct-link samples. These stay out of live search results. */
export const unavailableSamples: Record<ListingSample, Job> = {
  paused: requiredJob((job) => job.listingSample === "paused", "Missing paused sample job"),
  closed: requiredJob((job) => job.listingSample === "closed", "Missing closed sample job"),
  expired: requiredJob((job) => job.listingSample === "expired", "Missing expired sample job"),
};

export const experienceLabel = ({ min, max }: Job["experience"]) =>
  max === 0 ? "Fresher" : `${min}–${max} yrs`;

export const matchesExperience = (job: Job, bucket: ExperienceBucket) => {
  const range = experienceBuckets[bucket];
  return job.experience.min <= range.max && job.experience.max >= range.min;
};

const EARTH_RADIUS_KM = 6371;

export function distanceKm([lat1, lng1]: [number, number], [lat2, lng2]: [number, number]) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

/** "Pandri, Raipur · 2.1 km" (or "Remote · Raipur") measured from the searched location. */
export function locationLine(job: Job, from: [number, number]) {
  if (job.workMode === "REMOTE") return `Remote · ${job.city.name}`;
  return `${job.company.area}, ${job.city.name} · ${distanceKm(from, job.company.position).toFixed(1)} km`;
}

const daysBetween = (fromIso: string, toIso: string) =>
  Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / 86_400_000);

/** Past "Apply by" dates expire a live role. Paused, closed and expired stay as seeded. */
export function listingStatus(job: Pick<Job, "status" | "validThrough">): JobStatus {
  if (job.status !== "live") return job.status;
  return daysBetween(SAMPLE_TODAY, job.validThrough) < 0 ? "expired" : "live";
}

/** Live listings accept applications. Paused, closed and expired do not. */
export const isOpen = (job: Pick<Job, "status" | "validThrough">) => listingStatus(job) === "live";

export function jobRouteKeys(job: Pick<Job, "slug" | "code">) {
  return job.code && job.code !== job.slug ? [job.slug, job.code] : [job.slug];
}

export function timeAgo(isoDate: string) {
  const days = daysBetween(isoDate, SAMPLE_TODAY);
  if (days <= 0) return "today";
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export const daysSince = (isoDate: string) => daysBetween(isoDate, SAMPLE_TODAY);

export const EXPIRING_SOON_DAYS = 7;

export const isExpiringSoon = (job: Pick<Job, "status" | "validThrough">) =>
  isOpen(job) && daysBetween(SAMPLE_TODAY, job.validThrough) <= EXPIRING_SOON_DAYS;

/** "Today", "Yesterday", "3 days ago", "1 week ago" for timelines and application cards. */
export function relativeDay(isoDate: string) {
  const days = daysSince(isoDate);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
}

export async function getJob(citySlug: string, jobSlug: string) {
  return jobs.find((job) => job.city.slug === citySlug && jobKey(job, jobSlug)) ?? null;
}

export async function getJobBySlug(jobSlug: string) {
  return jobByKey(jobs, jobSlug);
}

export async function getAllJobs() {
  return jobs;
}

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export const formatSalary = ({ min, max }: Job["salary"]) =>
  `${rupees.format(min)}–${rupees.format(max).replace("₹", "")} a month`;

/** "₹15,000 – ₹20,000 / month", as on the Job Detail panel. */
export const formatSalaryRange = ({ min, max }: Job["salary"]) =>
  `${rupees.format(min)} – ${rupees.format(max)} / month`;

/** "₹15k–20k/mo", as on the Job Card salary badge. */
export const formatSalaryShort = ({ min, max }: Job["salary"]) => {
  const k = (value: number) => `${Math.round(value / 1000)}k`;
  return `₹${k(min)}–${k(max)}/mo`;
};

export const formatRupees = (value: number) => rupees.format(value);

const longDate = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const formatDate = (isoDate: string) => longDate.format(new Date(`${isoDate}T00:00:00Z`));

const dayMonth = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

/** "17 Oct" */
export const formatDayMonth = (isoDate: string) => dayMonth.format(new Date(`${isoDate}T00:00:00Z`));
