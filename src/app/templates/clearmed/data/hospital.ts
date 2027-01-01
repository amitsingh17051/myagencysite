import photo0 from "@/app/templates/clearmed/images/doctor-cardiology.webp";
import photo1 from "@/app/templates/clearmed/images/doctor-neurology.webp";
import photo2 from "@/app/templates/clearmed/images/doctor-orthopedics.webp";
import photo3 from "@/app/templates/clearmed/images/doctor-pediatrics.webp";
export type ToneVariant =
  | "rose"
  | "blue"
  | "cyan"
  | "violet"
  | "indigo"
  | "emerald"
  | "amber";

export interface Department {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  icon:
    | "HeartPulse"
    | "Brain"
    | "Baby"
    | "Bone"
    | "Stethoscope"
    | "Eye"
    | "Microscope"
    | "BellRing"
    | "PhoneCall"
    | "Globe"
    | "FileText"
    | "CalendarCheck";
  tone: ToneVariant;
  bestFor: string[];
  services: string[];
  floor: string;
  hours: string;
  waitTime: string;
  phoneExt: string;
  doctorsCount: number;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  departmentId: string;
  departmentName: string;
  experience: string;
  rating: number;
  reviews: number;
  image: string;
  languages: string[];
  availability: string;
  nextSlot: string;
  education: string;
  bio: string;
  telehealth: boolean;
}

export interface TriageOption {
  id: string;
  label: string;
  subtitle: string;
  icon:
    | "PhoneMissed"
    | "CalendarClock"
    | "HeartPulse"
    | "Baby"
    | "Brain"
    | "Bone"
    | "Video"
    | "Hospital"
    | "Clock"
    | "ShieldCheck"
    | "Globe"
    | "ClipboardList";
  recommendedDeptIds: string[];
}

export interface Testimonial {
  id: string;
  patientName: string;
  visitType: string;
  rating: number;
  quote: string;
  date: string;
  initials: string;
  tone: ToneVariant;
}

export interface ResourceArticle {
  id: string;
  category: "Patient Guide" | "Wellness" | "Insurance" | "Digital Care";
  title: string;
  summary: string;
  readTime: string;
  date: string;
  content: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOSPITAL_INFO = {
  name: "ClearMed",
  fullName: "ClearMed Medical Center",
  tagline: "Compassionate care, connected seamlessly.",
  phone: "+1 (800) 492-5688",
  emergencyPhone: "911 / +1 (800) 492-5911",
  email: "care@clearmedhospital.com",
  address: "420 Brookside Medical Plaza, Suite 100, Boston, MA 02115",
  hours: "Open 24/7 for Emergency & Urgent Care",
  outpatientHours: "Mon – Sat: 7:00 AM – 8:00 PM · Sun: 9:00 AM – 5:00 PM",
  rating: "4.9",
  patientsServed: "180K+ Happy patients",
};

export const TONE_STYLES: Record<
  ToneVariant,
  { bg: string; iconBg: string; text: string; pillBg: string; pillText: string }
> = {
  rose: {
    bg: "bg-[#FFF1F4]",
    iconBg: "bg-[#FDE2E9]",
    text: "text-[#E14A72]",
    pillBg: "bg-[color:var(--cm-tint)]",
    pillText: "text-[#3562D8]",
  },
  blue: {
    bg: "bg-[#F0F6FF]",
    iconBg: "bg-[#DCEAFE]",
    text: "text-[color:var(--cm-brand)]",
    pillBg: "bg-[color:var(--cm-tint)]",
    pillText: "text-[#3562D8]",
  },
  cyan: {
    bg: "bg-[#ECFAFC]",
    iconBg: "bg-[#D3F3F8]",
    text: "text-[#0D9BB4]",
    pillBg: "bg-[color:var(--cm-tint)]",
    pillText: "text-[#3562D8]",
  },
  violet: {
    bg: "bg-[#F5F2FF]",
    iconBg: "bg-[#E6DFFE]",
    text: "text-[#6D4FE0]",
    pillBg: "bg-[color:var(--cm-tint)]",
    pillText: "text-[#3562D8]",
  },
  indigo: {
    bg: "bg-[#F2F4FF]",
    iconBg: "bg-[#DFE4FD]",
    text: "text-[#4A5BE6]",
    pillBg: "bg-[color:var(--cm-tint)]",
    pillText: "text-[#3562D8]",
  },
  emerald: {
    bg: "bg-[#ECFBF4]",
    iconBg: "bg-[#D1F5E4]",
    text: "text-[#149A64]",
    pillBg: "bg-[color:var(--cm-tint)]",
    pillText: "text-[#3562D8]",
  },
  amber: {
    bg: "bg-[#FFF8EC]",
    iconBg: "bg-[#FDEBC8]",
    text: "text-[#D48417]",
    pillBg: "bg-[color:var(--cm-tint)]",
    pillText: "text-[#3562D8]",
  },
};

export const DEPARTMENTS: Department[] = [
  {
    id: "cardiology",
    slug: "cardiology",
    name: "Cardiology & Heart Care",
    shortDesc:
      "Preventive screenings, ECG diagnostics, and personalized cardiac treatment plans from board-certified heart specialists.",
    fullDesc:
      "Our Cardiology Center combines non-invasive imaging, rapid ECG diagnostics, and collaborative heart failure management under one roof. From annual preventive checks to post-procedure rehabilitation, every patient receives a dedicated care coordinator.",
    icon: "HeartPulse",
    tone: "rose",
    bestFor: ["Chest Screening", "ECG & Echo", "Preventive Care"],
    services: [
      "Echocardiography & Stress Testing",
      "Hypertension & Cholesterol Management",
      "Arrhythmia & Pacemaker Monitoring",
      "Cardiac Rehabilitation Programs",
    ],
    floor: "North Wing, Floor 3",
    hours: "Mon – Sat · 7:30 AM – 7:00 PM",
    waitTime: "~12 min avg check-in",
    phoneExt: "Ext. 3102",
    doctorsCount: 14,
  },
  {
    id: "neurology",
    slug: "neurology",
    name: "Neurology & Spine",
    shortDesc:
      "Targeted care for migraines, nerve conditions, memory wellness, and stroke recovery with high-resolution imaging.",
    fullDesc:
      "Our Neurology & Spine team treats complex neurological and neuromuscular disorders using 3T MRI imaging, EEG labs, and multidisciplinary rehabilitation. Same-week consultations are available both in person and via secure video.",
    icon: "Brain",
    tone: "blue",
    bestFor: ["Migraine Care", "MRI Imaging", "Stroke Recovery"],
    services: [
      "Chronic Migraine & Headache Clinic",
      "EEG & Nerve Conduction Studies",
      "Memory & Cognitive Wellness",
      "Movement Disorder Management",
    ],
    floor: "East Pavilion, Floor 4",
    hours: "Mon – Fri · 8:00 AM – 6:30 PM",
    waitTime: "~15 min avg check-in",
    phoneExt: "Ext. 4208",
    doctorsCount: 11,
  },
  {
    id: "pediatrics",
    slug: "pediatrics",
    name: "Pediatrics & Family Care",
    shortDesc:
      "Gentle, reassuring care for newborns, children, and teens — from immunizations to same-day sick visits.",
    fullDesc:
      "Built around calm spaces and family-centered communication, our Pediatrics unit supports every milestone from newborn checkups through adolescent health. Parents get 24/7 nurse messaging and fast telehealth triage.",
    icon: "Baby",
    tone: "cyan",
    bestFor: ["Well-Child Visits", "Vaccinations", "Same-Day Sick Care"],
    services: [
      "Newborn & Infant Wellness Checks",
      "Childhood Immunizations & School Physicals",
      "Pediatric Asthma & Allergy Clinic",
      "24/7 Nurse Video Triage",
    ],
    floor: "Garden Wing, Floor 2",
    hours: "Daily · 7:00 AM – 8:00 PM",
    waitTime: "~10 min avg check-in",
    phoneExt: "Ext. 2104",
    doctorsCount: 18,
  },
  {
    id: "orthopedics",
    slug: "orthopedics",
    name: "Orthopedics & Rehab",
    shortDesc:
      "Joint preservation, sports injury recovery, and guided physical therapy designed to restore pain-free movement.",
    fullDesc:
      "Whether recovering from a sports sprain or planning joint care, our orthopedic surgeons and physical therapists build personalized recovery roadmaps with on-site digital X-ray and gait therapy studios.",
    icon: "Bone",
    tone: "indigo",
    bestFor: ["Sports Injuries", "Joint Mobility", "Physical Therapy"],
    services: [
      "Digital X-Ray & Musculoskeletal Ultrasound",
      "ACL, Shoulder & Knee Rehabilitation",
      "Arthritis & Joint Preservation",
      "Minimally Invasive Orthopedic Surgery",
    ],
    floor: "West Wing, Floor 2",
    hours: "Mon – Sat · 7:00 AM – 7:00 PM",
    waitTime: "~14 min avg check-in",
    phoneExt: "Ext. 2410",
    doctorsCount: 12,
  },
  {
    id: "diagnostics",
    slug: "diagnostics",
    name: "Lab & Diagnostic Imaging",
    shortDesc:
      "Fast, accurate blood panels, CT, MRI, and ultrasound results delivered securely to your patient portal same day.",
    fullDesc:
      "ClearMed's accredited lab and radiology center delivers rapid turnaround without sacrificing precision. Digital results upload directly to your portal with clear physician commentary so you never wait wondering.",
    icon: "Microscope",
    tone: "violet",
    bestFor: ["Same-Day Labs", "Digital Results", "Health Panels"],
    services: [
      "Comprehensive Metabolic & Wellness Panels",
      "3T MRI, Low-Dose CT & Ultrasound",
      "Allergy & Hormonal Testing",
      "Online Result Interpretation",
    ],
    floor: "Main Building, Floor 1",
    hours: "Mon – Sun · 6:30 AM – 7:30 PM",
    waitTime: "~8 min avg check-in",
    phoneExt: "Ext. 1150",
    doctorsCount: 9,
  },
  {
    id: "telehealth",
    slug: "telehealth",
    name: "24/7 Virtual Care & Triage",
    shortDesc:
      "Speak with a licensed clinician via encrypted HD video for prescriptions, follow-ups, and rapid care guidance.",
    fullDesc:
      "Skip the waiting room for everyday symptoms, lab reviews, and follow-up visits. Our integrated telehealth suite connects you with ClearMed doctors in minutes with prescriptions sent straight to your preferred pharmacy.",
    icon: "CalendarCheck",
    tone: "emerald",
    bestFor: ["Instant Access", "E-Prescriptions", "Follow-Up Visits"],
    services: [
      "On-Demand Urgent Video Consultations",
      "Post-Visit & Medication Follow-Ups",
      "Mental Wellness Counseling",
      "Multilingual Interpreter Support",
    ],
    floor: "Virtual / Online",
    hours: "Open 24 Hours · 7 Days",
    waitTime: "~4 min avg wait",
    phoneExt: "Ext. 5000",
    doctorsCount: 22,
  },
];

export const PATIENT_SOLUTIONS = [
  {
    id: "reminders",
    title: "Automated Visit Reminders",
    desc: "Stay right on schedule with calm SMS, email, and portal confirmations, prep checklists, and easy one-tap rescheduling.",
    icon: "BellRing" as const,
    tone: "rose" as ToneVariant,
    bestFor: ["Fewer Missed Visits", "Clear Prep Steps", "On-Time Check-In"],
    deptId: "telehealth",
  },
  {
    id: "routing",
    title: "Smart Care Routing",
    desc: "Reach the right specialist, nurse line, or clinic wing on the very first call with zero confusing phone menus.",
    icon: "PhoneCall" as const,
    tone: "blue" as ToneVariant,
    bestFor: ["Faster Help", "Right Specialist", "24/7 Nurse Line"],
    deptId: "cardiology",
  },
  {
    id: "multilingual",
    title: "Multilingual Support",
    desc: "Speak comfortably in your preferred language. Live interpreters and translated visit summaries across 18+ languages.",
    icon: "Globe" as const,
    tone: "cyan" as ToneVariant,
    bestFor: ["Inclusive Care", "Clear Instructions", "18+ Languages"],
    deptId: "pediatrics",
  },
  {
    id: "followups",
    title: "Proactive Follow-Up Calls",
    desc: "Our care coordinators check in after procedures, reschedule cancellations smoothly, and track lab follow-through.",
    icon: "HeartPulse" as const,
    tone: "indigo" as ToneVariant,
    bestFor: ["Faster Recovery", "Care Continuity", "Peace of Mind"],
    deptId: "cardiology",
  },
  {
    id: "records",
    title: "Unified Health Records",
    desc: "Access imaging scans, prescriptions, immunization history, and visit notes in one clean, portable patient portal.",
    icon: "Stethoscope" as const,
    tone: "blue" as ToneVariant,
    bestFor: ["Zero Paperwork", "Instant Lab Access", "Shared Care"],
    deptId: "diagnostics",
  },
  {
    id: "intake",
    title: "Digital Patient Intake",
    desc: "Complete check-in forms, insurance cards, and symptom notes from home so your clinic visit starts right on time.",
    icon: "FileText" as const,
    tone: "violet" as ToneVariant,
    bestFor: ["Faster Check-In", "Paperless Forms", "Accurate History"],
    deptId: "orthopedics",
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-hannah-chen",
    name: "Dr. Hannah Miller",
    role: "Chief of Cardiology",
    departmentId: "cardiology",
    departmentName: "Cardiology & Heart Care",
    experience: "14 yrs exp.",
    rating: 4.9,
    reviews: 342,
    image: photo0.src,
    languages: ["English", "Spanish"],
    availability: "Available Today",
    nextSlot: "2:30 PM",
    education: "MD, Harvard Medical School",
    bio: "Dr. Miller specializes in preventive cardiology, women's heart health, and non-invasive cardiac imaging with a warm, collaborative approach.",
    telehealth: true,
  },
  {
    id: "dr-daniel-park",
    name: "Dr. Daniel Brooks",
    role: "Senior Pediatrician",
    departmentId: "pediatrics",
    departmentName: "Pediatrics & Family Care",
    experience: "11 yrs exp.",
    rating: 5.0,
    reviews: 418,
    image: photo3.src,
    languages: ["English", "French"],
    availability: "Available Today",
    nextSlot: "4:00 PM",
    education: "MD, Johns Hopkins University",
    bio: "Dr. Brooks partners closely with parents from infancy through adolescence, focusing on gentle exams, sleep wellness, and preventive care.",
    telehealth: true,
  },
  {
    id: "dr-priya-nair",
    name: "Dr. Priya Nair",
    role: "Lead Neurologist",
    departmentId: "neurology",
    departmentName: "Neurology & Spine",
    experience: "12 yrs exp.",
    rating: 4.9,
    reviews: 289,
    image: photo1.src,
    languages: ["English", "Hindi", "Malayalam"],
    availability: "Tomorrow",
    nextSlot: "9:15 AM",
    education: "MD, Columbia University Vagelos",
    bio: "Dr. Nair focuses on migraine therapy, sleep neurology, and cognitive health, translating complex scans into calm, actionable care plans.",
    telehealth: true,
  },
  {
    id: "dr-marcus-reed",
    name: "Dr. Marcus Reed",
    role: "Orthopedic Surgeon",
    departmentId: "orthopedics",
    departmentName: "Orthopedics & Rehab",
    experience: "15 yrs exp.",
    rating: 4.8,
    reviews: 265,
    image: photo2.src,
    languages: ["English"],
    availability: "Available Today",
    nextSlot: "3:45 PM",
    education: "MD, Stanford School of Medicine",
    bio: "Dr. Reed specializes in sports medicine, arthroscopic knee and shoulder care, and rapid return-to-activity rehabilitation.",
    telehealth: false,
  },
];

export const CARE_FINDER_STEPS: {
  title: string;
  subtitle: string;
  multi: boolean;
  options: TriageOption[];
}[] = [
  {
    title: "What brings you to ClearMed today?",
    subtitle: "(Select all that apply)",
    multi: true,
    options: [
      {
        id: "heart",
        label: "Heart & Blood Pressure",
        subtitle: "Chest check, ECG, palpitations",
        icon: "HeartPulse",
        recommendedDeptIds: ["cardiology"],
      },
      {
        id: "scheduling",
        label: "Same-Day Video Visit",
        subtitle: "Speak to a doctor online fast",
        icon: "Video",
        recommendedDeptIds: ["telehealth"],
      },
      {
        id: "child",
        label: "Child & Family Care",
        subtitle: "Checkups, fever, vaccinations",
        icon: "Baby",
        recommendedDeptIds: ["pediatrics"],
      },
      {
        id: "neuro",
        label: "Headaches & Nerve Care",
        subtitle: "Migraines, dizziness, MRI",
        icon: "Brain",
        recommendedDeptIds: ["neurology"],
      },
      {
        id: "joints",
        label: "Joint, Back or Sports Pain",
        subtitle: "Sprains, mobility, rehab",
        icon: "Bone",
        recommendedDeptIds: ["orthopedics"],
      },
      {
        id: "labs",
        label: "Lab Tests & Check-In",
        subtitle: "Blood panels, imaging, records",
        icon: "ClipboardList",
        recommendedDeptIds: ["diagnostics"],
      },
    ],
  },
  {
    title: "How would you prefer to be seen?",
    subtitle: "(Choose your ideal visit style)",
    multi: false,
    options: [
      {
        id: "video-now",
        label: "Online Video Call",
        subtitle: "Available in under 15 mins",
        icon: "Video",
        recommendedDeptIds: ["telehealth"],
      },
      {
        id: "in-person",
        label: "In-Person Clinic Visit",
        subtitle: "Full exam & on-site diagnostics",
        icon: "Hospital",
        recommendedDeptIds: ["cardiology", "diagnostics"],
      },
      {
        id: "early-slot",
        label: "First Available Slot",
        subtitle: "Fastest opening today",
        icon: "Clock",
        recommendedDeptIds: ["telehealth", "pediatrics"],
      },
      {
        id: "insurance",
        label: "Insurance & Cost Check",
        subtitle: "Verify coverage before booking",
        icon: "ShieldCheck",
        recommendedDeptIds: ["diagnostics"],
      },
      {
        id: "multilingual-opt",
        label: "Interpreter Requested",
        subtitle: "18+ languages available live",
        icon: "Globe",
        recommendedDeptIds: ["pediatrics", "telehealth"],
      },
      {
        id: "followup",
        label: "Follow-Up & Results",
        subtitle: "Review scans or prescriptions",
        icon: "CalendarClock",
        recommendedDeptIds: ["diagnostics", "neurology"],
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    patientName: "Elena Kowalski",
    visitType: "Telehealth & Cardiology",
    rating: 5,
    quote:
      "I booked a video consultation in two minutes, received my lab order immediately, and met Dr. Miller the next afternoon. It genuinely felt like modern healthcare should feel.",
    date: "2 weeks ago",
    initials: "EK",
    tone: "rose",
  },
  {
    id: "t2",
    patientName: "James Patel",
    visitType: "Pediatrics Visit",
    rating: 5,
    quote:
      "When our daughter had a late-evening fever, the 24/7 nurse line connected us right away and got us a calm morning appointment with zero waiting room stress.",
    date: "1 month ago",
    initials: "JP",
    tone: "blue",
  },
  {
    id: "t3",
    patientName: "Sophia Alvarez",
    visitType: "Orthopedics & Rehab",
    rating: 5,
    quote:
      "From digital X-rays to my physical therapy plan, every single reminder and scan showed up cleanly in the portal. The team made recovery feel effortless.",
    date: "3 weeks ago",
    initials: "SA",
    tone: "cyan",
  },
];

export const RESOURCES: ResourceArticle[] = [
  {
    id: "r1",
    category: "Patient Guide",
    title: "Preparing for Your First Video Consultation",
    summary:
      "A quick 3-minute checklist covering lighting, medication lists, and how prescriptions work after telehealth visits.",
    readTime: "3 min read",
    date: "Dec 18, 2026",
    content: [
      "Find a quiet, well-lit spot and test your camera and microphone five minutes before your appointment starts.",
      "Keep a photo or list of your current medications, allergies, and any recent home blood pressure or temperature readings handy.",
      "After the call, your physician uploads your care summary directly to your ClearMed portal and sends any prescriptions electronically to your pharmacy.",
    ],
  },
  {
    id: "r2",
    category: "Wellness",
    title: "Preventive Heart Screening Milestones by Age",
    summary:
      "Learn when to schedule routine lipid panels, blood pressure tracking, and baseline ECG evaluations with cardiology.",
    readTime: "5 min read",
    date: "Dec 12, 2026",
    content: [
      "In your 20s and 30s, a baseline blood pressure check and fasting lipid panel every 4–5 years establishes healthy benchmarks.",
      "Starting at age 40, annual cardiovascular risk reviews help identify subtle shifts early when lifestyle adjustments are most effective.",
      "If you have a family history of heart conditions, our preventive cardiology clinic offers personalized early screening plans.",
    ],
  },
  {
    id: "r3",
    category: "Insurance",
    title: "Accepted Insurance Plans & Transparent Estimates",
    summary:
      "Understand in-network coverage, copays, HSA/FSA usage, and how to receive a clear estimate before your visit.",
    readTime: "4 min read",
    date: "Dec 04, 2026",
    content: [
      "ClearMed accepts most major PPO, HMO, Medicare, and employer-sponsored plans, plus self-pay transparent bundles for lab panels.",
      "Upload your insurance card once during digital intake and our coordinators verify coverage before you arrive.",
      "Questions about billing? Reach our Patient Financial Care team Monday through Friday from 8:00 AM to 6:00 PM.",
    ],
  },
  {
    id: "r4",
    category: "Digital Care",
    title: "How Same-Day Lab & Imaging Results Appear Online",
    summary:
      "See how our physicians add plain-language notes alongside your diagnostic panels and radiology reports.",
    readTime: "3 min read",
    date: "Nov 28, 2026",
    content: [
      "Routine blood work completed before noon is typically published to your patient portal by the same evening.",
      "Every imaging scan includes both the radiologist's report and a concise follow-up note from your ordering doctor.",
      "If a value needs attention, our care team reaches out proactively to schedule a quick review call.",
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: "How quickly can I book an appointment with a specialist?",
    answer:
      "Virtual urgent care visits are typically available within 15 minutes, 24/7. Primary care, pediatrics, and most specialist consultations offer same-day or next-day openings.",
  },
  {
    id: "f2",
    question: "Do I need to create an account before booking a visit?",
    answer:
      "No account is required to request an appointment in this template. Select a department, doctor, or time slot and receive an instant confirmation saved locally to your Patient Portal demo.",
  },
  {
    id: "f3",
    question: "Are telehealth video visits covered by insurance?",
    answer:
      "Yes, most major insurance plans cover telehealth consultations at the same copay as an in-person clinic visit. Self-pay transparent pricing is also available for uninsured patients.",
  },
  {
    id: "f4",
    question: "What languages do your care coordinators and interpreters support?",
    answer:
      "We offer complimentary live medical interpretation in 18+ languages including Spanish, Mandarin, French, Hindi, Arabic, Portuguese, Korean, and ASL.",
  },
  {
    id: "f5",
    question: "Where should I go for life-threatening emergencies?",
    answer:
      "Call 911 immediately or visit our 24/7 Emergency Department on the Main Building Ground Floor (Entrance B, 420 Brookside Medical Plaza) with dedicated ambulance and drop-off lanes.",
  },
];

export const HOSPITAL_STATS = [
  { value: "4.9/5", label: "Average Patient Rating" },
  { value: "180K+", label: "Patients Cared For" },
  { value: "120+", label: "Board-Certified Doctors" },
  { value: "<12m", label: "Avg. Check-In Wait" },
];
