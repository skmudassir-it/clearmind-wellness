import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faHeart,
  faBrain,
  faLeaf,
  faCompass,
  faHandHoldingHeart,
  faStar,
  faUserGroup,
  faSeedling,
  faCalendarCheck,
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
  faClock,
  faShield,
  faGraduationCap,
  faFaceSmile,
  faWandMagicSparkles,
  faClipboardCheck,
  faQuoteLeft,
} from "@fortawesome/free-solid-svg-icons";

export interface ServiceItem {
  title: string;
  slug: string;
  description: string;
  icon: IconDefinition;
  image: string;
  features: string[];
  badge: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  image: string;
  category: string;
  result: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  initials: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const services: ServiceItem[] = [
  {
    title: "Anxiety Relief Coaching",
    slug: "anxiety-relief",
    description: "Evidence-based techniques to manage anxiety, reduce panic attacks, and build lasting calm through CBT and mindfulness practices.",
    icon: faBrain,
    image: "/images/services/anxiety-relief.jpg",
    features: [
      "Cognitive Behavioral Therapy (CBT)",
      "Panic attack management",
      "Breathing & grounding exercises",
      "Anxiety trigger identification",
      "Personalized coping strategies",
    ],
    badge: "Most Popular",
  },
  {
    title: "Depression Support",
    slug: "depression-support",
    description: "Compassionate coaching to navigate depression, rediscover joy, and rebuild motivation through behavioral activation and positive psychology.",
    icon: faHeart,
    image: "/images/services/depression-support.jpg",
    features: [
      "Behavioral activation therapy",
      "Mood tracking & monitoring",
      "Positive psychology interventions",
      "Motivation rebuilding plans",
      "Relapse prevention strategies",
    ],
    badge: "Compassionate",
  },
  {
    title: "Stress Management",
    slug: "stress-management",
    description: "Practical tools to reduce chronic stress, prevent burnout, and create sustainable work-life balance through mindfulness and time management.",
    icon: faLeaf,
    image: "/images/services/stress-management.jpg",
    features: [
      "Burnout prevention plans",
      "Mindfulness meditation",
      "Time management systems",
      "Boundary-setting coaching",
      "Stress resilience training",
    ],
    badge: "Essential",
  },
  {
    title: "Life Transitions Coaching",
    slug: "life-transitions",
    description: "Navigate major life changes — career shifts, divorce, relocation — with clarity, confidence, and a personalized roadmap forward.",
    icon: faCompass,
    image: "/images/services/life-transitions.jpg",
    features: [
      "Transition planning",
      "Identity & values exploration",
      "Decision-making frameworks",
      "Confidence rebuilding",
      "Action-oriented goal setting",
    ],
    badge: "Transformative",
  },
  {
    title: "Mindfulness Training",
    slug: "mindfulness-training",
    description: "Learn mindfulness and meditation techniques to cultivate present-moment awareness, emotional regulation, and inner peace.",
    icon: faSeedling,
    image: "/images/services/mindfulness-training.jpg",
    features: [
      "Guided meditation sessions",
      "Body scan practices",
      "Mindful movement exercises",
      "Emotional regulation tools",
      "Daily mindfulness routines",
    ],
    badge: "Foundational",
  },
  {
    title: "Self-Esteem Building",
    slug: "self-esteem-building",
    description: "Transform negative self-talk, build authentic confidence, and develop a healthy self-image through proven self-compassion techniques.",
    icon: faStar,
    image: "/images/services/self-esteem-building.jpg",
    features: [
      "Self-compassion training",
      "Negative thought reframing",
      "Strengths identification",
      "Assertiveness coaching",
      "Confidence-building exercises",
    ],
    badge: "Empowering",
  },
  {
    title: "Relationship Counseling",
    slug: "relationship-counseling",
    description: "Improve communication, resolve conflicts, and build deeper connections in your personal and professional relationships.",
    icon: faUserGroup,
    image: "/images/services/relationship-counseling.jpg",
    features: [
      "Communication skill building",
      "Conflict resolution",
      "Boundary setting",
      "Attachment style work",
      "Trust rebuilding",
    ],
    badge: "Connecting",
  },
  {
    title: "Grief & Loss Support",
    slug: "grief-support",
    description: "Gentle, compassionate support through loss — whether bereavement, divorce, or life changes — helping you find meaning and healing.",
    icon: faHandHoldingHeart,
    image: "/images/services/grief-support.jpg",
    features: [
      "Grief processing techniques",
      "Meaning-making work",
      "Memorial & ritual guidance",
      "Emotional expression tools",
      "Community support connection",
    ],
    badge: "Gentle",
  },
];

export const projects: ProjectItem[] = [
  {
    title: "From Panic to Peace",
    description: "Helped a corporate executive overcome debilitating panic attacks in 12 sessions using CBT and exposure therapy.",
    image: "/images/projects/project-1.jpg",
    category: "Anxiety Relief",
    result: "Zero panic attacks in 6 months, returned to public speaking",
  },
  {
    title: "Rebuilding After Loss",
    description: "Guided a widowed parent through grief counseling and life restructuring over 8 months of weekly sessions.",
    image: "/images/projects/project-2.jpg",
    category: "Grief Support",
    result: "Rediscovered purpose, rebuilt social connections, returned to work",
  },
  {
    title: "Burnout to Balance",
    description: "Coached a healthcare worker through severe burnout with stress management and mindfulness training.",
    image: "/images/projects/project-3.jpg",
    category: "Stress Management",
    result: "Reduced stress scores by 65%, established sustainable work boundaries",
  },
  {
    title: "Confidence Unleashed",
    description: "Self-esteem program for a creative professional struggling with imposter syndrome and self-doubt.",
    image: "/images/projects/project-4.jpg",
    category: "Self-Esteem",
    result: "Launched a successful freelance business within 4 months",
  },
  {
    title: "Divorce Transition Success",
    description: "Life transitions coaching for a recently divorced individual rebuilding identity and direction.",
    image: "/images/projects/project-5.jpg",
    category: "Life Transitions",
    result: "New career path, healthy co-parenting, emotional stability achieved",
  },
  {
    title: "Mindful Recovery",
    description: "Mindfulness training program for a veteran managing PTSD symptoms and reintegration challenges.",
    image: "/images/projects/project-6.jpg",
    category: "Mindfulness",
    result: "70% reduction in hypervigilance symptoms, improved sleep quality",
  },
];

export const team: TeamMember[] = [
  {
    name: "Dr. Sarah Chen",
    role: "Founder & Lead Coach",
    image: "/images/team/team-1.jpg",
    bio: "Licensed clinical psychologist with 15+ years in mental health. Specializes in CBT, mindfulness, and positive psychology.",
    initials: "SC",
  },
  {
    name: "Marcus Rivera",
    role: "Senior Wellness Coach",
    image: "/images/team/team-2.jpg",
    bio: "Certified life coach and meditation teacher. Brings 10 years of experience in stress management and mindfulness training.",
    initials: "MR",
  },
  {
    name: "Priya Patel",
    role: "Grief & Trauma Specialist",
    image: "/images/team/team-3.jpg",
    bio: "Specializes in grief counseling, trauma-informed care, and life transitions. Trained in EMDR and somatic therapy.",
    initials: "PP",
  },
  {
    name: "James Okonkwo",
    role: "Relationship Coach",
    image: "/images/team/team-4.jpg",
    bio: "Certified couples counselor and communication coach. Focuses on attachment theory and conflict resolution.",
    initials: "JO",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: "ClearMind gave me tools I use every day. My anxiety doesn't control my life anymore — I have a sense of calm I never thought possible.",
    name: "Alex T.",
    role: "Anxiety Relief Client",
    image: "/images/team/team-1.jpg",
  },
  {
    quote: "After losing my spouse, I felt completely lost. The grief support program helped me find meaning again and rebuild my life step by step.",
    name: "Diana M.",
    role: "Grief Support Client",
    image: "/images/team/team-2.jpg",
  },
  {
    quote: "I went from burnout and exhaustion to having real work-life balance. The stress management coaching literally saved my career and my health.",
    name: "Robert K.",
    role: "Stress Management Client",
    image: "/images/team/team-3.jpg",
  },
  {
    quote: "The mindfulness training transformed how I relate to my thoughts. I'm more present with my family and less reactive at work.",
    name: "Lisa N.",
    role: "Mindfulness Training Client",
    image: "/images/team/team-4.jpg",
  },
  {
    quote: "I walked in with zero self-confidence and walked out ready to start my own business. The self-esteem coaching changed everything.",
    name: "Jordan W.",
    role: "Self-Esteem Client",
    image: "/images/team/team-1.jpg",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$120",
    period: "/session",
    description: "Perfect for those beginning their mental wellness journey.",
    features: [
      "50-minute individual sessions",
      "Personalized wellness plan",
      "Weekly progress tracking",
      "Email support between sessions",
      "Resource library access",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Growth",
    price: "$450",
    period: "/month",
    description: "Our most popular plan for consistent, deep progress. Save 25% vs single sessions.",
    features: [
      "4 sessions per month",
      "Priority scheduling",
      "Crisis support line access",
      "Custom meditation library",
      "Progress reports & assessments",
      "Monthly wellness workshop",
    ],
    highlighted: true,
    cta: "Most Popular",
  },
  {
    name: "Transform",
    price: "$800",
    period: "/month",
    description: "Intensive support for those ready for profound transformation.",
    features: [
      "8 sessions per month",
      "24/7 text support access",
      "Family session included",
      "Nutrition & lifestyle coaching",
      "Advanced CBT & EMDR tools",
      "Quarterly deep-dive retreats",
      "Lifetime resource access",
    ],
    highlighted: false,
    cta: "Go Premium",
  },
];

export const faqs = [
  {
    q: "What's the difference between coaching and therapy?",
    a: "Coaching focuses on your present and future — building skills, setting goals, and creating action plans. Therapy often addresses past trauma and clinical diagnoses. Our coaches are trained in both domains and will recommend therapy if that's a better fit for your needs.",
  },
  {
    q: "How many sessions will I need?",
    a: "Most clients see significant progress in 8-12 sessions. However, every journey is unique. We'll assess your progress together and adjust the frequency and duration based on your goals and comfort level.",
  },
  {
    q: "Do you offer virtual sessions?",
    a: "Yes! All our sessions are available virtually via secure video conferencing. We also offer in-person sessions at our flagship studio in Portland, OR. Hybrid options are available.",
  },
  {
    q: "Is everything I share confidential?",
    a: "Absolutely. We adhere to strict confidentiality standards. Your personal information and session content are protected under HIPAA guidelines and our privacy policy. Nothing is shared without your written consent.",
  },
  {
    q: "What if I need medication?",
    a: "As coaches, we don't prescribe medication. However, we work closely with a network of psychiatrists and can provide referrals if medication may benefit your treatment plan. We'll coordinate care to ensure integrated support.",
  },
  {
    q: "Can I switch between plans?",
    a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle. We'll help you find the right level of support as your needs evolve.",
  },
];

export const siteConfig = {
  name: "ClearMind Wellness Co.",
  tagline: "Your Path to Mental Clarity & Emotional Wellbeing",
  description: "ClearMind Wellness Co. provides compassionate mental health coaching through evidence-based practices. We help you overcome anxiety, depression, stress, and life transitions with personalized, action-oriented support.",
  phone: "(503) 555-0142",
  email: "hello@clearmindwellness.com",
  address: "742 Evergreen Terrace, Suite 200, Portland, OR 97201",
  hours: "Mon–Fri: 8am–7pm | Sat: 9am–3pm",
  social: {
    instagram: "#",
    facebook: "#",
    linkedin: "#",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
};
