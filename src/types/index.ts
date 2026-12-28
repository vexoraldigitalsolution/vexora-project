// Shared TypeScript domain models (Service, CaseStudy, BlogPost, PricingTier, Testimonial, Enquiry)

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  icon: "code" | "palette" | "smartphone" | "shopping-bag" | "cloud" | "sparkles";
  timeline: string;
  features: string[];
  deliverables: string[];
  idealFor: string[];
  techStack: string[];
  faqs: ServiceFaq[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  duration: string;
  summary: string;
  metric: string;
  tags: string[];
  featured?: boolean;
  challenge: string;
  solution: string;
  results: string[];
  metrics: CaseStudyMetric[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  publishedAt: string;
  author: string;
  content: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  billingNote: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export interface EnquiryPayload {
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
}
