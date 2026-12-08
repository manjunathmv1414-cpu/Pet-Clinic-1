import clinicReceptionPhoto from '../assets/images/clinic_interior_reception_1795265191249.jpg';

export const CLINIC_PHOTO_URL = clinicReceptionPhoto;

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  intro: string;
  category: 'Core Medicine' | 'Diagnostics & Procedures' | 'Lifecycle Care';
  duration: string;
  species: string;
  artworkId:
    | 'consultation'
    | 'vaccination'
    | 'diagnostics'
    | 'surgery'
    | 'dental'
    | 'preventive'
    | 'senior'
    | 'nutrition'
    | 'urgent';
  photoPosition: string;
  benefits: { title: string; detail: string }[];
  expectSteps: { step: string; title: string; description: string }[];
  relatedSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  experience: string;
  education: string;
  registration: string;
  specialInterests: string[];
  quote: string;
  bio: string;
  approach: string;
  languages: string[];
  monogram: string;
  accentTone: 'crimson' | 'burgundy' | 'charcoal' | 'mist';
  silhouetteType: 'dog-care' | 'feline-care' | 'diagnostic' | 'dental';
}

export interface FacilityArea {
  id: string;
  title: string;
  category: 'Arrival' | 'Consultation' | 'Clinical' | 'Diagnostics';
  caption: string;
  details: string;
  designFocus: string;
  photoPosition: string;
  photoScale: string;
  aspectClass: string;
  usePhoto: boolean;
  blueprintType: 'reception' | 'consultation' | 'examination' | 'diagnostics' | 'treatment' | 'waiting';
}

export interface JournalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  keyTakeaway?: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category:
    | 'Vaccination'
    | 'Canine Health'
    | 'Feline Wellness'
    | 'Dental Hygiene'
    | 'Nutrition'
    | 'Senior Care'
    | 'Preventive Visits';
  publishedDate: string;
  readTime: string;
  authorId: string;
  excerpt: string;
  intro: string;
  visualTheme: 'vaccine' | 'canine' | 'feline' | 'dental' | 'nutrition' | 'senior';
  sections: JournalSection[];
  relatedSlugs: string[];
}

export interface JourneyStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  graphic: 'booking' | 'consultation' | 'assessment' | 'treatment' | 'followup';
}

export interface ClientReflection {
  id: string;
  petLabel: string;
  visitContext: string;
  rating: number;
  highlight: string;
  quote: string;
  caretakerLabel: string;
  petSpecies: 'dog' | 'cat';
}

export interface FaqItem {
  id: string;
  category: 'Appointments' | 'Clinical Visits' | 'Preventive Care' | 'Services';
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: 'Paw Harmony Veterinary Care',
  shortName: 'Paw Harmony',
  tagline: 'Evidence-based veterinary medicine built around calm, attentive companion care.',
  addressLine1: '418 Alder Grove Avenue, Suite 100',
  addressLine2: 'Portland, OR 97205',
  phone: '(503) 555-0194',
  phoneHref: 'tel:+15035550194',
  email: 'care@pawharmonyvet.com',
  emailHref: 'mailto:care@pawharmonyvet.com',
  hours: [
    { days: 'Monday – Friday', time: '08:00 – 19:00' },
    { days: 'Saturday', time: '09:00 – 16:00' },
    { days: 'Sunday', time: 'Closed (Partner 24h ER referral)' },
  ],
  established: '2018',
};

export const SERVICES: ServiceItem[] = [
  {
    slug: 'general-consultation',
    index: '01',
    title: 'General Veterinary Consultation',
    shortTitle: 'General Consultation',
    tagline: 'Unrushed nose-to-tail clinical examinations designed around calm handling.',
    summary:
      'Comprehensive physical assessments covering cardiovascular, respiratory, dermatological, musculoskeletal, and behavioural health for dogs and cats.',
    intro:
      'Every clinical decision starts with attentive listening. Our 30-minute standard consultation appointments allow your veterinarian to observe your companion calmly, perform a systematic physical examination, and discuss findings clearly before recommending any next steps.',
    category: 'Core Medicine',
    duration: '30 – 45 minutes',
    species: 'Dogs & Cats',
    artworkId: 'consultation',
    photoPosition: '82% 55%',
    benefits: [
      {
        title: 'Early Subtle-Sign Detection',
        detail:
          'Dogs and cats instinctively mask discomfort. Thorough palpation, auscultation, and oral checks uncover emerging concerns before they escalate.',
      },
      {
        title: 'Species-Separated Calm Environment',
        detail:
          'Dedicated canine and feline waiting alcoves and quiet consultation rooms reduce stress hormones for more accurate vital-sign readings.',
      },
      {
        title: 'Transparent Clinical Plans',
        detail:
          'You receive a clear written care summary, medication instructions, and upfront cost estimates prior to any diagnostic or treatment procedure.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Calm Arrival & Check-In',
        description:
          'Settle into our separate cat or dog waiting alcoves while our nursing team reviews your pet’s prior health notes and weight trend.',
      },
      {
        step: '02',
        title: 'History & Lifestyle Conversation',
        description:
          'Your veterinarian discusses appetite, mobility, sleep patterns, home environment, and any behavioural shifts you have noticed.',
      },
      {
        step: '03',
        title: 'Full Physical Examination',
        description:
          'A gentle, systematic check of eyes, ears, oral cavity, lymph nodes, heart, lungs, abdomen, coat, and joint range of motion.',
      },
      {
        step: '04',
        title: 'Personalised Care Summary',
        description:
          'Clear explanation of clinical findings, tailored recommendations, and follow-up timeline sent straight to your email.',
      },
    ],
    relatedSlugs: ['preventive-healthcare', 'pet-vaccination', 'diagnostic-services'],
    faqs: [
      {
        question: 'How long is a standard veterinary consultation?',
        answer:
          'Routine consultations are scheduled for 30 minutes, with extended 45-minute appointments available for new patients, complex medical histories, or multi-pet households.',
      },
      {
        question: 'Can I request the same veterinarian for follow-up visits?',
        answer:
          'Yes. Continuity of care helps us recognise subtle individual changes over time. You may select a preferred clinician when booking.',
      },
    ],
  },
  {
    slug: 'pet-vaccination',
    index: '02',
    title: 'Pet Vaccination',
    shortTitle: 'Pet Vaccination',
    tagline: 'Risk-assessed immunisation protocols tailored to your pet’s age and lifestyle.',
    summary:
      'Evidence-based puppy, kitten, and adult booster vaccination programmes designed to protect against infectious disease without unnecessary over-vaccination.',
    intro:
      'Responsible immunisation balances essential disease protection with your pet’s individual exposure risk. Rather than following a one-size-fits-all schedule, our veterinarians assess lifestyle factors—travel, boarding, outdoor access, and local disease prevalence—before administering every vaccine.',
    category: 'Core Medicine',
    duration: '20 – 30 minutes',
    species: 'Puppies, Kittens, Adult Dogs & Cats',
    artworkId: 'vaccination',
    photoPosition: '68% 48%',
    benefits: [
      {
        title: 'Pre-Vaccine Wellness Check Included',
        detail:
          'We only vaccinate healthy patients. Every vaccination appointment includes a thorough physical examination to confirm readiness.',
      },
      {
        title: 'Tailored Core & Non-Core Protocols',
        detail:
          'Core vaccines protect every pet; non-core immunisations are recommended selectively based on your companion’s daily environment.',
      },
      {
        title: 'Digital Immunisation Records',
        detail:
          'Receive organised vaccination certificates and timely renewal reminders for travel, grooming, or boarding requirements.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Lifestyle & History Review',
        description:
          'We review previous vaccination certificates, age stage, and daily exposure to parks, waterways, or other animals.',
      },
      {
        step: '02',
        title: 'Health Readiness Check',
        description:
          'Temperature, heart rate, respiratory health, and hydration are assessed prior to administering any vaccine.',
      },
      {
        step: '03',
        title: 'Low-Stress Administration',
        description:
          'Gentle handling and distraction techniques keep puppy, kitten, and adult vaccination experiences calm and positive.',
      },
      {
        step: '04',
        title: 'Aftercare Guidance & Schedule',
        description:
          'Clear advice on normal post-vaccine restfulness and a written calendar for upcoming boosters or titre testing.',
      },
    ],
    relatedSlugs: ['general-consultation', 'preventive-healthcare', 'nutrition-guidance'],
    faqs: [
      {
        question: 'When should puppies and kittens begin their vaccination series?',
        answer:
          'Initial vaccinations typically begin between 6 and 8 weeks of age, followed by scheduled boosters every 3 to 4 weeks until 16 weeks of age.',
      },
      {
        question: 'Do indoor-only cats still require vaccinations?',
        answer:
          'Yes. Core feline vaccines remain important even for indoor cats, as certain resilient viruses can enter homes on shoes, clothing, or during emergency clinic visits.',
      },
    ],
  },
  {
    slug: 'diagnostic-services',
    index: '03',
    title: 'Diagnostic Services',
    shortTitle: 'Diagnostic Services',
    tagline: 'Accurate in-house pathology and imaging for timely clinical answers.',
    summary:
      'In-house haematology, serum biochemistry, urinalysis, microscopy, and digital radiography supporting rapid, evidence-led diagnosis.',
    intro:
      'When your pet is unwell or showing unexplained lethargy, timely answers reduce anxiety and allow targeted treatment sooner. Our in-house diagnostic suite enables our veterinarians to evaluate blood chemistry, organ markers, cytology, and digital X-rays within the clinic.',
    category: 'Diagnostics & Procedures',
    duration: '30 – 90 minutes',
    species: 'Dogs & Cats',
    artworkId: 'diagnostics',
    photoPosition: '46% 45%',
    benefits: [
      {
        title: 'Same-Day In-House Laboratory Panels',
        detail:
          'Complete blood counts, organ biochemistry, and urinalysis processed onsite for prompt treatment decisions.',
      },
      {
        title: 'Low-Dose Digital Radiography',
        detail:
          'High-resolution digital imaging captures thoracic, abdominal, and orthopaedic views swiftly with minimal patient restraint.',
      },
      {
        title: 'Reference Lab Collaboration',
        detail:
          'For complex endocrinology, histopathology, or specialised culture panels, we partner directly with accredited veterinary reference laboratories.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Diagnostic Plan Discussion',
        description:
          'Your veterinarian explains why specific tests are recommended, what they rule in or out, and expected turnaround times.',
      },
      {
        step: '02',
        title: 'Gentle Sample Collection or Imaging',
        description:
          'Trained veterinary nurses collect blood or urine samples calmly, or position your pet comfortably in our quiet imaging area.',
      },
      {
        step: '03',
        title: 'Clinician Interpretation',
        description:
          'Results are evaluated alongside your pet’s physical examination findings—never viewed in isolation.',
      },
      {
        step: '04',
        title: 'Visual Walkthrough & Next Steps',
        description:
          'We review imaging and lab markers with you clearly so you understand every part of the recommended care pathway.',
      },
    ],
    relatedSlugs: ['general-consultation', 'surgical-procedures', 'senior-pet-care'],
    faqs: [
      {
        question: 'Does my pet need to fast before diagnostic blood work?',
        answer:
          'An 8-to-12-hour overnight fast (with fresh water still available) is often helpful for baseline biochemistry panels, though we will confirm exact instructions for diabetic, young, or unwell pets.',
      },
      {
        question: 'How soon are laboratory results available?',
        answer:
          'In-house haematology, chemistry, and urinalysis results are typically reviewed the same day; specialised external reference panels generally return within 2 to 5 business days.',
      },
    ],
  },
  {
    slug: 'surgical-procedures',
    index: '04',
    title: 'Surgical Procedures',
    shortTitle: 'Surgical Procedures',
    tagline: 'Rigorous anaesthetic monitoring, sterile theatre standards, and attentive pain management.',
    summary:
      'Routine desexing and soft-tissue surgical procedures performed with pre-anaesthetic screening, dedicated nurse monitoring, and tailored recovery care.',
    intro:
      'Entrusting your pet for surgery requires complete confidence in clinical safety. At Paw Harmony, every surgical patient receives an individualised anaesthetic protocol, continuous multiparameter monitoring by a dedicated veterinary nurse, active thermal support, and structured post-operative pain control.',
    category: 'Diagnostics & Procedures',
    duration: 'Day-stay surgical admission',
    species: 'Dogs & Cats',
    artworkId: 'surgery',
    photoPosition: '32% 52%',
    benefits: [
      {
        title: 'Individualised Anaesthetic Protocols',
        detail:
          'Pre-anaesthetic physical exams and optional blood screening tailor medication dosing to your pet’s age, breed, and organ function.',
      },
      {
        title: 'Dedicated Recovery Nursing',
        detail:
          'Quiet, warmed recovery bays keep canine and feline patients comfortable and closely observed from extubation to discharge.',
      },
      {
        title: 'Multimodal Pain Management',
        detail:
          'Proactive analgesic planning before, during, and after surgery supports calmer, faster healing at home.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Pre-Surgical Admission',
        description:
          'Morning check-in with your veterinary nurse to verify fasting, review the consent plan, and answer any last-minute questions.',
      },
      {
        step: '02',
        title: 'Preparation & Sterile Procedure',
        description:
          'Pre-medication reduces anxiety before induction, followed by continuous heart, oxygen, blood pressure, and temperature monitoring.',
      },
      {
        step: '03',
        title: 'Monitored Recovery & Update Call',
        description:
          'Once your pet is awake and resting comfortably, our team calls you directly with a post-procedure update and discharge time.',
      },
      {
        step: '04',
        title: 'Discharge & Re-Check Visit',
        description:
          'Written home care instructions, pain medication guidance, and a complimentary post-operative wound assessment.',
      },
    ],
    relatedSlugs: ['diagnostic-services', 'dental-healthcare', 'general-consultation'],
    faqs: [
      {
        question: 'What types of surgery are performed at Paw Harmony?',
        answer:
          'We perform routine desexing (spay and neuter), mass removals, wound reconstruction, and selected soft-tissue procedures. Complex orthopaedic or specialist surgeries are coordinated seamlessly with board-certified surgical referral centres.',
      },
      {
        question: 'Will my pet receive pain relief to take home?',
        answer:
          'Yes. Every surgical plan includes tailored pain relief administered in-clinic and appropriate take-home medication with clear dosing guidance.',
      },
    ],
  },
  {
    slug: 'dental-healthcare',
    index: '05',
    title: 'Dental Healthcare',
    shortTitle: 'Dental Healthcare',
    tagline: 'Comprehensive oral health assessments and professional dental prophylaxis.',
    summary:
      'Oral examinations, ultrasonic scaling and polishing under anaesthesia, dental charting, extractions where clinically necessary, and home dental guidance.',
    intro:
      'Periodontal disease is one of the most frequent yet overlooked causes of chronic discomfort in dogs and cats. Beyond bad breath, untreated gum inflammation can affect tooth roots and overall systemic health. Our dental programme combines thorough oral checks with gentle professional treatment and practical home care routines.',
    category: 'Diagnostics & Procedures',
    duration: 'Consultation or day-stay procedure',
    species: 'Dogs & Cats',
    artworkId: 'dental',
    photoPosition: '75% 42%',
    benefits: [
      {
        title: 'Tooth-by-Tooth Charting',
        detail:
          'During professional dental procedures, every tooth and gum pocket is examined and documented so hidden issues below the gumline are addressed.',
      },
      {
        title: 'Ultrasonic Scaling & Polishing',
        detail:
          'Gentle plaque and calculus removal followed by enamel polishing helps slow future tartar accumulation.',
      },
      {
        title: 'Practical Home-Care Coaching',
        detail:
          'Realistic brushing demonstrations and veterinary-approved dental chew recommendations tailored to your pet’s temperament.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Conscious Oral Assessment',
        description:
          'Your veterinarian grades tartar build-up, checks gum health, and identifies fractured or sensitive teeth during a consultation.',
      },
      {
        step: '02',
        title: 'Safe Anaesthetic Dental Procedure',
        description:
          'Protected airway anaesthesia allows stress-free sub-gingival cleaning, polishing, and thorough probing of every tooth.',
      },
      {
        step: '03',
        title: 'Targeted Treatment & Comfort',
        description:
          'If diseased or painful teeth require extraction, local nerve blocks and gentle closure keep recovery comfortable.',
      },
      {
        step: '04',
        title: 'Long-Term Oral Hygiene Plan',
        description:
          'Discharge review with before-and-after notes plus simple weekly habits to maintain healthy gums.',
      },
    ],
    relatedSlugs: ['surgical-procedures', 'preventive-healthcare', 'senior-pet-care'],
    faqs: [
      {
        question: 'Why is general anaesthesia necessary for professional dental cleaning?',
        answer:
          'Most dental disease develops beneath the gumline where awake scaling cannot safely reach. Protected anaesthesia keeps your pet still, pain-free, and protected from inhaling debris or water.',
      },
      {
        question: 'What signs suggest my pet needs a dental check?',
        answer:
          'Persistent halitosis, red or bleeding gums, yellow-brown tartar along the molars, pawing at the mouth, or dropping dry kibble are common early indicators.',
      },
    ],
  },
  {
    slug: 'preventive-healthcare',
    index: '06',
    title: 'Preventive Healthcare',
    shortTitle: 'Preventive Healthcare',
    tagline: 'Proactive wellness roadmaps built for every life stage.',
    summary:
      'Annual and bi-annual wellness reviews, parasite prevention, microchipping, baseline health screening, and seasonal risk protection.',
    intro:
      'The most compassionate veterinary medicine prevents avoidable illness before it begins. Our preventive healthcare programmes weave together regular physical checks, tailored flea, tick, and heartworm protection, weight tracking, and baseline laboratory screening matched to each stage of your pet’s life.',
    category: 'Lifecycle Care',
    duration: '30 minutes',
    species: 'Dogs & Cats',
    artworkId: 'preventive',
    photoPosition: '24% 60%',
    benefits: [
      {
        title: 'Year-Round Parasite Strategy',
        detail:
          'Targeted protection against fleas, ticks, intestinal worms, and heartworm calibrated to local seasonal risks.',
      },
      {
        title: 'Baseline Wellness Tracking',
        detail:
          'Recording healthy normal values for weight, blood chemistry, and dental status makes future changes immediately recognisable.',
      },
      {
        title: 'Microchipping & Identification Checks',
        detail:
          'ISO microchip implantation and annual scanner checks confirm your contact registration stays current.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Life-Stage Risk Profile',
        description:
          'Evaluate age, breed predispositions, outdoor habits, and household routines to map key preventive priorities.',
      },
      {
        step: '02',
        title: 'Physical & Parasite Review',
        description:
          'Complete body condition score, coat and skin inspection, dental grading, and parasite protection audit.',
      },
      {
        step: '03',
        title: 'Preventive Care Calendar',
        description:
          'A clear 12-month schedule covering boosters, parasite doses, and recommended wellness checkpoints.',
      },
      {
        step: '04',
        title: 'Ongoing Support Between Visits',
        description:
          'Friendly reminders and direct clinical guidance whenever seasonal changes or travel plans arise.',
      },
    ],
    relatedSlugs: ['pet-vaccination', 'general-consultation', 'nutrition-guidance'],
    faqs: [
      {
        question: 'How often should a healthy adult pet have a wellness visit?',
        answer:
          'Healthy adult dogs and cats benefit from at least one comprehensive preventive examination every 12 months, shifting to every 6 months as they enter their senior years.',
      },
      {
        question: 'Can preventive care be combined with a vaccination appointment?',
        answer:
          'Yes. We routinely align annual wellness examinations, parasite reviews, and due boosters into a single calm appointment.',
      },
    ],
  },
  {
    slug: 'senior-pet-care',
    index: '07',
    title: 'Senior Pet Care',
    shortTitle: 'Senior Pet Care',
    tagline: 'Dedicated comfort, mobility support, and gentle monitoring for ageing companions.',
    summary:
      'Bi-annual senior wellness assessments, arthritis and joint comfort plans, blood pressure monitoring, kidney and thyroid screening, and quality-of-life guidance.',
    intro:
      'Ageing is not a disease, yet older dogs and cats deserve closer clinical partnership. As pets reach 7 years and beyond (earlier for giant canine breeds), subtle shifts in joint comfort, renal function, vision, or thyroid balance can emerge quietly. Our senior care visits focus on preserving vitality, comfort, and daily joy.',
    category: 'Lifecycle Care',
    duration: '45 minutes',
    species: 'Senior Dogs (7+ yrs) & Senior Cats (8+ yrs)',
    artworkId: 'senior',
    photoPosition: '88% 65%',
    benefits: [
      {
        title: 'Mobility & Osteoarthritis Plans',
        detail:
          'Combining home-environment adjustments, weight optimisation, targeted therapies, and safe pain management to keep walks and jumps comfortable.',
      },
      {
        title: 'Proactive Organ & Blood Pressure Checks',
        detail:
          'Routine screening for kidney health, thyroid balance, and feline hypertension enables gentle early dietary or medical support.',
      },
      {
        title: 'Compassionate Quality-of-Life Partnership',
        detail:
          'Honest, empathetic clinical guidance supporting families through every chapter of an older companion’s care.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Comfort & Mobility Questionnaire',
        description:
          'We review stiffness after rest, stair hesitation, water intake, appetite, and sleep changes at home.',
      },
      {
        step: '02',
        title: 'Gentle Orthopaedic & Systemic Exam',
        description:
          'Unrushed examination performed on padded mats or at floor level so arthritic pets stay comfortable throughout.',
      },
      {
        step: '03',
        title: 'Senior Baseline Screening',
        description:
          'Targeted blood, urine, and blood pressure checks tailored to senior canine and feline health markers.',
      },
      {
        step: '04',
        title: 'Six-Month Comfort Roadmap',
        description:
          'Practical home adjustments, nutrition tweaks, and scheduled check-ins to track comfort over time.',
      },
    ],
    relatedSlugs: ['diagnostic-services', 'nutrition-guidance', 'dental-healthcare'],
    faqs: [
      {
        question: 'At what age is my dog or cat considered a senior?',
        answer:
          'Most cats and small-to-medium dogs enter their senior life stage around 7 to 8 years of age, while large and giant breed dogs benefit from senior screening from 5 to 6 years.',
      },
      {
        question: 'My older dog simply seems slower—could it be treatable discomfort?',
        answer:
          'Often yes. Reluctance to climb stairs, lagging on walks, or licking joints frequently reflects manageable joint stiffness rather than inevitable ageing.',
      },
    ],
  },
  {
    slug: 'nutrition-guidance',
    index: '08',
    title: 'Nutrition Guidance',
    shortTitle: 'Nutrition Guidance',
    tagline: 'Clinical dietary planning for healthy growth, weight balance, and medical support.',
    summary:
      'Evidence-based life-stage feeding plans, structured weight management programmes, food sensitivity trials, and therapeutic diets for medical conditions.',
    intro:
      'Nutrition directly shapes immune resilience, joint longevity, coat quality, and digestive comfort. With countless conflicting pet food claims online, our veterinary team offers calm, objective nutritional guidance grounded in veterinary physiology and your companion’s specific clinical profile.',
    category: 'Lifecycle Care',
    duration: '30 minutes',
    species: 'Dogs & Cats',
    artworkId: 'nutrition',
    photoPosition: '56% 58%',
    benefits: [
      {
        title: 'Accurate Caloric & Portion Calculations',
        detail:
          'Precise resting energy requirements and body condition scoring take the guesswork out of daily feeding quantities.',
      },
      {
        title: 'Therapeutic Diet Guidance',
        detail:
          'Targeted nutritional support for renal care, urinary health, gastrointestinal sensitivity, skin allergies, and joint wellness.',
      },
      {
        title: 'Sustainable Weight Management',
        detail:
          'Supportive nurse weight check-ins help pets achieve healthy body condition safely without hunger or crash dieting.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Complete Diet & Treat Audit',
        description:
          'We evaluate current meals, toppers, dental chews, and training treats to map actual daily intake.',
      },
      {
        step: '02',
        title: 'Body & Muscle Condition Scoring',
        description:
          'Hands-on assessment of both healthy lean muscle mass and fat coverage across ribs and waistline.',
      },
      {
        step: '03',
        title: 'Tailored Feeding Plan',
        description:
          'Clear gram-based portions, transition schedule, and evidence-based diet options matching your household routine.',
      },
      {
        step: '04',
        title: 'Progress Weigh-Ins',
        description:
          'Complimentary quick nurse weigh-ins help calibrate portions smoothly as your pet’s body condition improves.',
      },
    ],
    relatedSlugs: ['preventive-healthcare', 'senior-pet-care', 'general-consultation'],
    faqs: [
      {
        question: 'How quickly should I transition my pet to a new diet?',
        answer:
          'We generally recommend a gradual 7-to-10-day transition, slowly increasing the proportion of the new food to protect digestive stability.',
      },
      {
        question: 'Can nutrition help manage recurring skin or digestive issues?',
        answer:
          'Yes. Structured veterinary elimination diet trials are the gold standard for identifying true dietary sensitivities in dogs and cats.',
      },
    ],
  },
  {
    slug: 'urgent-care',
    index: '09',
    title: 'Daytime Urgent Care',
    shortTitle: 'Daytime Urgent Care',
    tagline: 'Same-day triage and stabilisation for unexpected illness or injury during clinic hours.',
    summary:
      'Reserved same-day clinical slots for sudden vomiting, wounds, allergic reactions, breathing distress, or acute lameness during open hours, with direct referral pathways after hours.',
    intro:
      'Unexpected health scares never wait for a convenient week. During our regular operating hours (Monday–Friday 08:00–19:00, Saturday 09:00–16:00), Paw Harmony reserves dedicated urgent triage slots for sudden illness or injury. For overnight or Sunday emergencies, we maintain coordinated handover links with local 24-hour veterinary emergency hospitals.',
    category: 'Core Medicine',
    duration: 'Immediate triage during open hours',
    species: 'Dogs & Cats',
    artworkId: 'urgent',
    photoPosition: '42% 62%',
    benefits: [
      {
        title: 'Phone Triage Before You Travel',
        detail:
          'Calling ahead lets our nursing team prepare an examination room immediately and advise safe transport steps.',
      },
      {
        title: 'Rapid Stabilisation & Diagnostics',
        detail:
          'In-house blood testing, fluid therapy, pain relief, and digital radiography enable prompt daytime assessment.',
      },
      {
        title: 'Seamless 24-Hour Hospital Handover',
        detail:
          'If overnight intensive monitoring is needed, we transfer complete digital records directly to our partner 24-hour emergency hospital.',
      },
    ],
    expectSteps: [
      {
        step: '01',
        title: 'Call Our Triage Desk',
        description:
          'Speak directly with our veterinary team on (503) 555-0194 so we can assess urgency and prepare for your arrival.',
      },
      {
        step: '02',
        title: 'Priority Clinical Assessment',
        description:
          'Upon arrival, a nurse evaluates vital signs right away and brings your pet straight into a quiet treatment or exam room.',
      },
      {
        step: '03',
        title: 'Stabilisation & Clear Communication',
        description:
          'Immediate comfort measures and clear updates on diagnostic findings and treatment options before proceeding.',
      },
      {
        step: '04',
        title: 'Recovery Plan or Specialist Transfer',
        description:
          'Structured home monitoring plan with next-day follow-up, or direct warm transfer if overnight hospitalisation is warranted.',
      },
    ],
    relatedSlugs: ['diagnostic-services', 'surgical-procedures', 'general-consultation'],
    faqs: [
      {
        question: 'Is Paw Harmony a 24-hour overnight emergency hospital?',
        answer:
          'No. We provide daytime urgent care during our listed clinic hours (Mon–Fri 08:00–19:00, Sat 09:00–16:00). Outside these hours, our phone greeting connects you immediately with our trusted local 24-hour emergency referral hospital.',
      },
      {
        question: 'Should I call before bringing in an injured or acutely unwell pet?',
        answer:
          'Whenever possible, please call ahead so our clinical team can clear a treatment table and meet you promptly at the entrance.',
      },
    ],
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-elena-lindqvist',
    name: 'Dr. Elena Lindqvist',
    credentials: 'DVM, MRCVS',
    role: 'Clinical Director & Principal Veterinarian',
    experience: '14 years in companion animal medicine',
    education: 'Doctor of Veterinary Medicine, University of California, Davis',
    registration: 'Licensed Companion Animal Veterinarian · Low-Stress Handling Certified',
    specialInterests: ['Internal Medicine', 'Soft-Tissue Surgery', 'Preventive Diagnostics'],
    quote:
      'Clinical precision matters most when it is delivered with stillness, patience, and deep respect for the bond between pet and family.',
    bio: 'Dr. Lindqvist founded Paw Harmony Veterinary Care with a clear ambition: to bridge hospital-grade diagnostic rigour with calm, unhurried architectural spaces that lower patient stress from the moment a carrier or lead crosses the threshold.',
    approach:
      'Known for unhurried consultations and transparent clinical communication, Elena walks families step-by-step through diagnostic reasoning so every decision feels informed and collaborative.',
    languages: ['English', 'Swedish'],
    monogram: 'EL',
    accentTone: 'crimson',
    silhouetteType: 'dog-care',
  },
  {
    id: 'dr-marcus-vance',
    name: 'Dr. Marcus Vance',
    credentials: 'BVSc, MANZCVS (Small Animal Medicine)',
    role: 'Senior Veterinarian — Feline & Senior Care',
    experience: '11 years in small animal practice',
    education: 'Bachelor of Veterinary Science (Hons), University of Sydney',
    registration: 'Member, Australian & New Zealand College of Veterinary Scientists',
    specialInterests: ['Feline Medicine', 'Senior Mobility & Comfort', 'Endocrinology'],
    quote:
      'Cats communicate softly. Giving them quiet elevation, scent familiarity, and extra time changes the accuracy of every clinical exam.',
    bio: 'Marcus leads Paw Harmony’s feline-friendly clinic standards and senior companion wellness programme. His clinical work focuses on subtle chronic conditions—kidney care, feline hyperthyroidism, and osteoarthritis comfort.',
    approach:
      'Advocates minimal-restraint examinations, often assessing nervous cats inside their familiar carrier base or greeting senior dogs on cushioned floor mats.',
    languages: ['English'],
    monogram: 'MV',
    accentTone: 'burgundy',
    silhouetteType: 'feline-care',
  },
  {
    id: 'dr-priya-nair',
    name: 'Dr. Priya Nair',
    credentials: 'DVM, CVA',
    role: 'Associate Veterinarian — Diagnostics & Dermatology',
    experience: '9 years in clinical practice',
    education: 'Doctor of Veterinary Medicine, Oregon State University',
    registration: 'Licensed Veterinarian · Diagnostic Imaging & Dermatology Focus',
    specialInterests: ['Diagnostic Imaging', 'Dermatology & Allergies', 'Clinical Nutrition'],
    quote:
      'Solving chronic skin or digestive discomfort takes detective work—combining accurate diagnostics with nutrition that fits real family life.',
    bio: 'Priya oversees our in-house diagnostic protocols and clinical nutrition consultations. She works closely with pet parents navigating seasonal allergies, dermatology flare-ups, and therapeutic diet transitions.',
    approach:
      'Prioritises clear visual explanations of lab work and radiographs alongside realistic, stepwise home care plans.',
    languages: ['English', 'Hindi'],
    monogram: 'PN',
    accentTone: 'charcoal',
    silhouetteType: 'diagnostic',
  },
  {
    id: 'dr-hannah-cho',
    name: 'Dr. Hannah Cho',
    credentials: 'DVM',
    role: 'Associate Veterinarian — Dentistry & Preventive Care',
    experience: '7 years in companion animal dentistry & general practice',
    education: 'Doctor of Veterinary Medicine, Washington State University',
    registration: 'Licensed Veterinarian · Companion Animal Dentistry Focus',
    specialInterests: ['Veterinary Dentistry', 'Puppy & Kitten Wellness', 'Anaesthetic Safety'],
    quote:
      'Protecting oral health early prevents years of silent discomfort—and keeps senior pets bright, playful, and eager at mealtime.',
    bio: 'Hannah directs Paw Harmony’s dental healthcare and puppy-and-kitten preventive foundations. Her careful approach to oral charting and gentle anaesthesia makes routine dental care calm and predictable.',
    approach:
      'Pairs gentle clinical handling with practical coaching so pet parents feel confident maintaining healthy daily routines at home.',
    languages: ['English', 'Korean'],
    monogram: 'HC',
    accentTone: 'mist',
    silhouetteType: 'dental',
  },
];

export const FACILITIES: FacilityArea[] = [
  {
    id: 'reception',
    title: 'Sunlit Reception & Care Concierge',
    category: 'Arrival',
    caption: 'Calm stone reception desk with acoustic timber cladding and abundant daylight.',
    details:
      'Designed without harsh glare or crowded counters, our arrival space welcomes families quietly while our coordinators prepare your pet’s chart before you step into a room.',
    designFocus: 'Acoustic softening & natural daylight',
    photoPosition: '46% 52%',
    photoScale: 'scale-105',
    aspectClass: 'md:col-span-7 md:row-span-2',
    usePhoto: true,
    blueprintType: 'reception',
  },
  {
    id: 'waiting-alcoves',
    title: 'Separate Cat & Dog Waiting Alcoves',
    category: 'Arrival',
    caption: 'Dedicated elevated feline perches and sheltered canine bays reduce cross-species stress.',
    details:
      'Cats wait in elevated timber alcoves out of direct canine sightlines, while dogs settle comfortably beside their owners on non-slip woven rugs.',
    designFocus: 'Visual separation & elevated feline bays',
    photoPosition: '86% 55%',
    photoScale: 'scale-110',
    aspectClass: 'md:col-span-5',
    usePhoto: true,
    blueprintType: 'waiting',
  },
  {
    id: 'lounge-area',
    title: 'Quiet Lounge & Garden Outlook',
    category: 'Arrival',
    caption: 'Deep burgundy upholstered seating facing native garden greenery for relaxed check-ins.',
    details:
      'Thoughtful spacing between seating clusters gives nervous or reactive dogs generous personal room before entering their consultation suite.',
    designFocus: 'Generous sightlines & calm seating',
    photoPosition: '14% 62%',
    photoScale: 'scale-110',
    aspectClass: 'md:col-span-5',
    usePhoto: true,
    blueprintType: 'waiting',
  },
  {
    id: 'consultation-rooms',
    title: 'Low-Stress Consultation Suites',
    category: 'Consultation',
    caption: 'Sound-insulated rooms equipped with warm non-slip exam surfaces and floor-level weighing.',
    details:
      'Each consultation room is dedicated to either feline or canine visits, eliminating lingering stress pheromones and allowing calm nose-to-tail assessments.',
    designFocus: 'Species-dedicated exam rooms',
    photoPosition: '50% 50%',
    photoScale: 'scale-100',
    aspectClass: 'md:col-span-4',
    usePhoto: false,
    blueprintType: 'consultation',
  },
  {
    id: 'diagnostic-suite',
    title: 'In-House Diagnostic & Imaging Suite',
    category: 'Diagnostics',
    caption: 'Same-day haematology, biochemistry analysers, and digital radiography in one quiet clinical zone.',
    details:
      'Centralising laboratory analysis and digital imaging lets our clinicians move from sample collection to clear answers within a single visit.',
    designFocus: 'Same-day lab & digital radiography',
    photoPosition: '50% 50%',
    photoScale: 'scale-100',
    aspectClass: 'md:col-span-4',
    usePhoto: false,
    blueprintType: 'diagnostics',
  },
  {
    id: 'treatment-theatre',
    title: 'Treatment, Dental & Surgical Suite',
    category: 'Clinical',
    caption: 'Enclosed sterile theatre, dental workstation, and warmed species-separated recovery bays.',
    details:
      'Designed around clear nursing sightlines, continuous anaesthetic monitoring, and hushed recovery spaces so surgical and dental patients wake calmly.',
    designFocus: 'Sterile theatre & monitored recovery',
    photoPosition: '50% 50%',
    photoScale: 'scale-100',
    aspectClass: 'md:col-span-4',
    usePhoto: false,
    blueprintType: 'treatment',
  },
];

export const CARE_JOURNEY: JourneyStage[] = [
  {
    number: '01',
    title: 'Appointment Booking',
    subtitle: 'Simple, structured scheduling',
    description:
      'Book online or by phone. We match appointment length to your pet’s needs and note any calm-handling preferences ahead of time.',
    graphic: 'booking',
  },
  {
    number: '02',
    title: 'Initial Consultation',
    subtitle: 'Listening before examining',
    description:
      'Your veterinarian takes time to greet your companion calmly and understand daily habits, medical history, and your specific questions.',
    graphic: 'consultation',
  },
  {
    number: '03',
    title: 'Health Assessment',
    subtitle: 'Thorough clinical evaluation',
    description:
      'A systematic nose-to-tail examination, supported by targeted in-house diagnostics only when clinically indicated.',
    graphic: 'assessment',
  },
  {
    number: '04',
    title: 'Recommended Treatment',
    subtitle: 'Clear options & gentle care',
    description:
      'We explain findings in plain language, present transparent care plans, and deliver compassionate treatment tailored to your pet.',
    graphic: 'treatment',
  },
  {
    number: '05',
    title: 'Follow-up & Preventive Care',
    subtitle: 'Long-term health partnership',
    description:
      'Post-visit check-ins, written home care summaries, and proactive wellness milestones keep your companion thriving year after year.',
    graphic: 'followup',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'puppy-and-kitten-vaccination-schedules-guide',
    title: 'Understanding Vaccination Schedules for Puppies, Kittens, and Adult Pets',
    category: 'Vaccination',
    publishedDate: 'October 14, 2026',
    readTime: '6 min read',
    authorId: 'dr-hannah-cho',
    excerpt:
      'How maternal immunity fades, why booster timing matters during the first 16 weeks, and how adult risk-based protocols keep protection balanced.',
    intro:
      'Vaccination is one of the most reliable tools in preventive veterinary medicine, yet timing often raises understandable questions for new and experienced pet parents alike. Understanding how immunity develops helps explain why a structured early series is followed by tailored adult boosters.',
    visualTheme: 'vaccine',
    sections: [
      {
        id: 'why-series-matter',
        heading: 'Why Puppies and Kittens Need a Multi-Visit Series',
        paragraphs: [
          'Newborn puppies and kittens receive temporary maternal antibodies through early nursing. While vital in the first weeks of life, those maternal antibodies gradually wane between 6 and 16 weeks—and while present, they can neutralise an early vaccine before the young immune system builds its own memory.',
          'Spacing vaccinations every 3 to 4 weeks through 16 weeks of age ensures that as soon as maternal antibodies drop below protective levels, your pet’s immune system responds safely and reliably.',
        ],
        keyTakeaway:
          'Completing the final puppy or kitten booster at or after 16 weeks of age is the cornerstone of durable early protection.',
      },
      {
        id: 'core-vs-lifestyle',
        heading: 'Core Vaccines vs. Lifestyle-Based Protection',
        paragraphs: [
          'Veterinary guidelines distinguish between core vaccines—recommended for all dogs or cats regardless of routine—and non-core vaccines chosen based on geography and daily activities.',
          'For dogs, core protection covers distemper, adenovirus, parvovirus, and rabies, while leptospirosis or bordetella may be added for dogs visiting parks, waterways, or grooming salons. For cats, core vaccines protect against panleukopenia, herpesvirus, calicivirus, and rabies, with feline leukaemia vaccination recommended for cats with outdoor access.',
        ],
      },
      {
        id: 'adult-boosters',
        heading: 'Balancing Adult Boosters with Annual Wellness Checks',
        paragraphs: [
          'Not every vaccine is required every year. After the 1-year booster, many core vaccines provide three-year protection, while annual wellness examinations remain essential for monitoring dental health, heart sounds, weight, and early organ markers.',
        ],
      },
    ],
    relatedSlugs: [
      'preventive-veterinary-visits-what-happens-annually',
      'cat-wellness-creating-calm-indoor-environments',
    ],
  },
  {
    slug: 'pet-dental-hygiene-beyond-fresh-breath',
    title: 'Pet Dental Hygiene: Why Oral Care Shapes Lifelong Wellbeing',
    category: 'Dental Hygiene',
    publishedDate: 'September 28, 2026',
    readTime: '5 min read',
    authorId: 'dr-hannah-cho',
    excerpt:
      'By age three, most dogs and cats show early periodontal changes. Learn how to spot subtle oral discomfort and build realistic home habits.',
    intro:
      'Many pet owners assume that as long as a dog or cat continues eating normally, their mouth must be comfortable. In clinical practice, animals rarely stop eating even with painful gingivitis or root inflammation—making proactive oral inspection essential.',
    visualTheme: 'dental',
    sections: [
      {
        id: 'below-the-gumline',
        heading: 'What Happens Beneath the Gumline',
        paragraphs: [
          'Soft bacterial plaque begins mineralising into firm tartar within 48 hours. As tartar extends under the gum margin, inflammation weakens the periodontal ligament supporting each tooth root.',
          'Early gingivitis is fully reversible with professional cleaning and home care, whereas advanced periodontal disease can lead to painful tooth resorption or root abscesses.',
        ],
        keyTakeaway:
          'Redness along the gum edge and persistent breath odour are early clinical cues worth checking before teeth loosen.',
      },
      {
        id: 'home-care-habits',
        heading: 'Realistic Daily and Weekly Home Dental Care',
        paragraphs: [
          'Gentle brushing with pet-safe enzymatic toothpaste remains the gold standard. Starting slowly—letting your pet taste the paste for a week before gently brushing the outer cheek teeth—builds lasting cooperation.',
          'For pets who resist brushing, veterinary-accepted dental diets, water additives, and appropriately sized chews offer meaningful support between professional exams.',
        ],
      },
    ],
    relatedSlugs: [
      'senior-pet-healthcare-recognising-quiet-changes',
      'nutrition-and-healthy-weight-practical-guide',
    ],
  },
  {
    slug: 'senior-pet-healthcare-recognising-quiet-changes',
    title: 'Senior Pet Healthcare: Recognising Quiet Changes Early',
    category: 'Senior Care',
    publishedDate: 'September 11, 2026',
    readTime: '7 min read',
    authorId: 'dr-marcus-vance',
    excerpt:
      'Subtle shifts in water intake, grooming habits, or post-nap stiffness often signal manageable conditions in older dogs and cats.',
    intro:
      'Living with an older companion is a privilege, and small adjustments in daily care can preserve remarkable comfort and playfulness well into a pet’s golden years. Because age-related shifts happen gradually, bi-annual veterinary reviews act as an objective compass.',
    visualTheme: 'senior',
    sections: [
      {
        id: 'mobility-signals',
        heading: 'Distinguishing Slowing Down from Joint Discomfort',
        paragraphs: [
          'Hesitating before jumping onto a sofa, lagging slightly on familiar walks, or a cat grooming its lower back less thoroughly are classic signs of joint stiffness.',
          'Modern veterinary mobility care combines padded resting surfaces, lean body weight maintenance, joint-supportive nutrition, and safe targeted therapies that restore ease of movement.',
        ],
      },
      {
        id: 'biannual-screening',
        heading: 'Why Six-Month Checkups Matter After Age Seven',
        paragraphs: [
          'Because one calendar year represents roughly five to seven physiological years for a senior pet, twice-yearly physical examinations and annual blood pressure, renal, and thyroid checks catch trends while simple interventions are most effective.',
        ],
        keyTakeaway:
          'Tracking thirst, weight, and stair confidence in a brief monthly note gives your veterinarian invaluable context.',
      },
    ],
    relatedSlugs: [
      'nutrition-and-healthy-weight-practical-guide',
      'common-dog-health-concerns-when-to-call-your-vet',
    ],
  },
  {
    slug: 'cat-wellness-creating-calm-indoor-environments',
    title: 'Cat Wellness: Low-Stress Routines and Reading Subtle Feline Signals',
    category: 'Feline Wellness',
    publishedDate: 'August 26, 2026',
    readTime: '5 min read',
    authorId: 'dr-marcus-vance',
    excerpt:
      'From carrier familiarity to vertical resting spaces and hydration tips—supporting physical and emotional feline health at home and at the clinic.',
    intro:
      'Cats thrive on predictability, vertical security, and subtle environmental cues. Many stress-related urinary or digestive issues improve dramatically when home environments and clinic visits honour natural feline behaviour.',
    visualTheme: 'feline',
    sections: [
      {
        id: 'stress-free-carriers',
        heading: 'Making the Carrier a Familiar Safe Space',
        paragraphs: [
          'If a carrier only appears ten minutes before a car journey, most cats immediately associate it with anxiety. Leaving a sturdy, top-opening carrier open in a sunlit room with familiar bedding transforms it into an everyday napping den.',
        ],
      },
      {
        id: 'hydration-and-litter',
        heading: 'Hydration and Litter-Box Observations',
        paragraphs: [
          'Placing wide ceramic water bowls away from food stations—and offering wet food alongside dry rations—supports urinary and kidney health. Any sudden increase in litter-box frequency, straining, or vocalisation warrants prompt veterinary assessment.',
        ],
        keyTakeaway:
          'For male cats in particular, repeated unsuccessful attempts to urinate is always an urgent medical concern.',
      },
    ],
    relatedSlugs: [
      'puppy-and-kitten-vaccination-schedules-guide',
      'preventive-veterinary-visits-what-happens-annually',
    ],
  },
  {
    slug: 'nutrition-and-healthy-weight-practical-guide',
    title: 'Nutrition and Healthy Weight: A Practical Clinical Framework',
    category: 'Nutrition',
    publishedDate: 'August 08, 2026',
    readTime: '6 min read',
    authorId: 'dr-priya-nair',
    excerpt:
      'How to assess body condition score accurately at home, measure portions reliably, and navigate life-stage dietary transitions.',
    intro:
      'Maintaining a lean, healthy body condition is one of the strongest evidence-backed predictors of canine and feline longevity—supporting joint health, metabolic balance, and respiratory comfort throughout life.',
    visualTheme: 'nutrition',
    sections: [
      {
        id: 'body-condition-score',
        heading: 'Looking Beyond the Scale: Body Condition Scoring',
        paragraphs: [
          'Breed weight charts are broad averages. Instead, veterinarians evaluate a 9-point Body Condition Score: you should be able to feel your pet’s ribs easily beneath a light covering of tissue without pressing hard, see a gentle waist taper from above, and note an abdominal tuck from the side.',
        ],
      },
      {
        id: 'measuring-portions',
        heading: 'Why Weighing Food Beats Scooping',
        paragraphs: [
          'Standard kitchen scoops can vary by 15 to 25 percent per meal—enough to drive gradual weight gain over a year. Weighing daily rations on a simple digital scale and keeping treats under 10 percent of total calories keeps nutrition consistent.',
        ],
        keyTakeaway:
          'Even a 10 percent reduction in excess weight noticeably reduces mechanical strain on ageing hips and knees.',
      },
    ],
    relatedSlugs: [
      'senior-pet-healthcare-recognising-quiet-changes',
      'common-dog-health-concerns-when-to-call-your-vet',
    ],
  },
  {
    slug: 'common-dog-health-concerns-when-to-call-your-vet',
    title: 'Common Dog Health Concerns: Calm Guidance on When to Book a Visit',
    category: 'Canine Health',
    publishedDate: 'July 21, 2026',
    readTime: '6 min read',
    authorId: 'dr-elena-lindqvist',
    excerpt:
      'Distinguishing mild, self-limiting hiccups from ear infections, skin flare-ups, digestive upset, and urgent warning signs.',
    intro:
      'Every dog owner eventually faces a moment of uncertainty: is this ear shake, skipped dinner, or limp something to monitor overnight, or does it need veterinary attention today? Having a clear clinical checklist replaces guesswork with calm action.',
    visualTheme: 'canine',
    sections: [
      {
        id: 'ears-and-skin',
        heading: 'Recurring Ear Shaking and Skin Itching',
        paragraphs: [
          'Head shaking, ear odour, paw licking, or red belly skin frequently stem from seasonal allergies or secondary yeast and bacterial overgrowth. Early cytology lets us treat the exact underlying cause rather than masking irritation.',
        ],
      },
      {
        id: 'urgent-red-flags',
        heading: 'Signs That Warrant Prompt Same-Day Assessment',
        paragraphs: [
          'Seek prompt veterinary triage for repeated vomiting or unproductive retching, sudden abdominal distension, pale gums, laboured breathing at rest, toxin ingestion, or inability to bear weight on a limb.',
        ],
        keyTakeaway:
          'When unsure, a quick triage phone call with our nursing team always helps you decide the safest next step.',
      },
    ],
    relatedSlugs: [
      'preventive-veterinary-visits-what-happens-annually',
      'pet-dental-hygiene-beyond-fresh-breath',
    ],
  },
  {
    slug: 'preventive-veterinary-visits-what-happens-annually',
    title: 'Inside an Annual Preventive Visit: What Your Veterinarian Checks',
    category: 'Preventive Visits',
    publishedDate: 'July 04, 2026',
    readTime: '4 min read',
    authorId: 'dr-elena-lindqvist',
    excerpt:
      'A step-by-step look at the 12-point physical examination performed during every routine wellness consultation at Paw Harmony.',
    intro:
      'When your dog or cat appears completely healthy, a routine annual appointment may seem brief on the surface—yet your veterinarian is evaluating dozens of subtle physiological indicators in sequence.',
    visualTheme: 'canine',
    sections: [
      {
        id: 'systematic-exam',
        heading: 'From Ophthalmic Clarity to Cardiac Auscultation',
        paragraphs: [
          'During a calm nose-to-tail exam, we inspect lens clarity and conjunctiva, check ear canals, evaluate gum capillary refill and molars, palpate peripheral lymph nodes, listen to heart valves and lung fields across both sides of the chest, and gently feel abdominal organ contours.',
        ],
      },
      {
        id: 'establishing-baseline',
        heading: 'The Power of Longitudinal Health Records',
        paragraphs: [
          'Comparing this year’s heart sounds, weight trend, and dental grade against last year’s baseline makes subtle developments unmistakable—giving your pet the quiet advantage of early preventive care.',
        ],
      },
    ],
    relatedSlugs: [
      'puppy-and-kitten-vaccination-schedules-guide',
      'senior-pet-healthcare-recognising-quiet-changes',
    ],
  },
];

export const CLIENT_REFLECTIONS: ClientReflection[] = [
  {
    id: 'ref-1',
    petLabel: 'Golden Retriever · Annual Wellness & Dental Review',
    visitContext: 'Verified Clinic Feedback · Consultation & Dentistry',
    rating: 5,
    highlight: 'Unhurried exam and clear written treatment plan',
    quote:
      'Our dog used to tremble walking into veterinary clinics. At Paw Harmony, the quiet dog alcove and floor-level greeting changed everything—every finding from his dental and cardiac check was explained clearly without pressure.',
    caretakerLabel: 'Verified Client Family (Dog Patient)',
    petSpecies: 'dog',
  },
  {
    id: 'ref-2',
    petLabel: 'Senior Domestic Shorthair · Feline Mobility & Screening',
    visitContext: 'Verified Clinic Feedback · Senior Feline Care',
    rating: 5,
    highlight: 'Separate elevated cat waiting area reduced travel stress',
    quote:
      'Having an elevated cat waiting alcove completely out of sight of dogs made a remarkable difference for our 13-year-old cat. Dr. Vance examined her calmly inside her carrier base and gave us a practical comfort plan.',
    caretakerLabel: 'Verified Client Family (Senior Cat Patient)',
    petSpecies: 'cat',
  },
  {
    id: 'ref-3',
    petLabel: 'Rescue Terrier · Diagnostic Workup & Nutrition Plan',
    visitContext: 'Verified Clinic Feedback · Diagnostics & Nutrition',
    rating: 5,
    highlight: 'Same-day lab answers and compassionate follow-up',
    quote:
      'When our terrier developed sudden digestive upset, the nursing team saw us the same afternoon, ran in-house blood panels within an hour, and followed up by phone the next morning to check on his recovery.',
    caretakerLabel: 'Verified Client Family (Canine Patient)',
    petSpecies: 'dog',
  },
];

export const CORE_FAQS: FaqItem[] = [
  {
    id: 'faq-schedule',
    category: 'Appointments',
    question: 'How can I schedule a consultation?',
    answer:
      'You can submit a booking request anytime through our online Appointment Booking page, or call our reception desk on (503) 555-0194 during clinic hours. Our coordinators confirm every online request promptly and match appointment duration to your pet’s needs.',
  },
  {
    id: 'faq-first-visit',
    category: 'Clinical Visits',
    question: 'What happens during a first veterinary visit?',
    answer:
      'We allow extra time during your first visit so your dog or cat can settle in calmly. After reviewing any prior vaccination or medical records, your veterinarian performs a complete nose-to-tail physical examination, discusses nutrition and preventive goals, and answers all your questions.',
  },
  {
    id: 'faq-vaccinations',
    category: 'Preventive Care',
    question: 'When should pets receive vaccinations?',
    answer:
      'Puppies and kittens typically start vaccinations between 6 and 8 weeks of age, with boosters every 3 to 4 weeks until 16 weeks old. Adult pets receive an initial 1-year booster followed by individualised core and lifestyle schedules reviewed annually.',
  },
  {
    id: 'faq-frequency',
    category: 'Preventive Care',
    question: 'How often should my pet visit a veterinarian?',
    answer:
      'Healthy adult dogs and cats should have a comprehensive preventive check at least once every 12 months. Puppies, kittens, senior companions (7+ years), and pets managing chronic conditions benefit from more frequent visits—typically every 6 months.',
  },
  {
    id: 'faq-bring',
    category: 'Appointments',
    question: 'What information should I bring to an appointment?',
    answer:
      'Please bring any previous vaccination certificates or clinic records, a list (or photos) of current medications, supplements, and foods, plus a brief note of any symptoms or questions. Cats travel most comfortably in a secure carrier lined with a familiar blanket.',
  },
  {
    id: 'faq-services',
    category: 'Services',
    question: 'Which veterinary services are available at Paw Harmony?',
    answer:
      'We provide General Veterinary Consultations, Pet Vaccination, In-House Diagnostic Services, Soft-Tissue Surgical Procedures, Dental Healthcare, Preventive Healthcare, Senior Pet Care, Nutrition Guidance, and Daytime Urgent Care during open hours.',
  },
];

export const EXTENDED_FAQS: FaqItem[] = [
  ...CORE_FAQS,
  {
    id: 'faq-cats-dogs',
    category: 'Clinical Visits',
    question: 'How does the clinic help anxious dogs or cats feel comfortable?',
    answer:
      'Our clinic features acoustic timber panelling, separate elevated cat waiting alcoves out of canine sightlines, species-dedicated consultation rooms, non-slip examination mats, and unhurried handling protocols.',
  },
  {
    id: 'faq-after-hours',
    category: 'Services',
    question: 'What should I do if my pet has an emergency outside clinic hours?',
    answer:
      'During open hours (Mon–Fri 08:00–19:00, Sat 09:00–16:00), call us immediately for daytime urgent triage. Overnight and on Sundays, our phone message directs you to our partner 24-hour veterinary emergency hospital, with full medical records shared seamlessly.',
  },
];

export const CLINIC_HISTORY = [
  {
    year: '2018',
    title: 'Foundation on Alder Grove',
    description:
      'Dr. Elena Lindqvist opened Paw Harmony with two consultation rooms and a commitment to low-stress architectural design.',
  },
  {
    year: '2020',
    title: 'In-House Diagnostic & Dental Expansion',
    description:
      'Added same-day haematology, digital radiography, and a dedicated veterinary dentistry workstation.',
  },
  {
    year: '2023',
    title: 'Separate Feline & Canine Arrival Architecture',
    description:
      'Completed our sunlit acoustic waiting lounge featuring elevated feline bays and serene canine alcoves.',
  },
  {
    year: '2026',
    title: 'Four-Doctor Multidisciplinary Team',
    description:
      'Serving dogs, cats, and families with integrated preventive care, diagnostics, surgery, dentistry, and senior medicine.',
  },
];
