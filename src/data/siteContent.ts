import type { ImageMetadata } from "astro";
import heroImage from "../assets/hero.webp";

export interface NavLink {
  label: string;
  href: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteMeta = {
  title: "Acme Launch — Your Product Headline",
  description: "A concise summary of what your product does for search engines and social previews.",
  brandName: "Acme",
};

export const navData = {
  links: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavLink[],
  cta: { label: "Get Started", href: "#pricing" },
};

export const heroData: {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  primaryCta: NavLink;
  secondaryCta?: NavLink;
  image?: ImageMetadata;
  imageAlt?: string;
} = {
  eyebrow: "Now in Public Beta",
  headline: "Launch faster without fighting your markup",
  subheadline:
    "Replace the placeholder text in src/data/siteContent.ts and your entire landing page updates automatically.",
  primaryCta: { label: "Start Free Trial", href: "#pricing" },
  secondaryCta: { label: "Explore Features", href: "#features" },
  image: heroImage,
  imageAlt: "Product dashboard preview",
};

export const featuresData = {
  heading: "Everything you need to launch",
  subheading: "Swap these cards with your actual value propositions.",
  items: [
    {
      title: "Single Source of Truth",
      description: "Keep headlines, pricing, and links in one typed file instead of scattered across HTML.",
      icon: "⚡",
    },
    {
      title: "Zero Client Bloat",
      description: "Ships clean static HTML by default for instant page loads on any device.",
      icon: "🚀",
    },
    {
      title: "Built-In Image Optimization",
      description: "Drop images into src/assets/ and Astro converts and resizes them at build time.",
      icon: "🖼️",
    },
  ] satisfies FeatureItem[],
};

export const pricingData = {
  heading: "Simple, transparent pricing",
  subheading: "Start free and upgrade as your team scales.",
  tiers: [
    {
      name: "Starter",
      price: "$0",
      period: "/month",
      description: "For solo builders testing an idea.",
      features: ["Up to 3 projects", "Basic analytics", "Community support"],
      ctaLabel: "Get Started",
      ctaHref: "#",
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      description: "For growing teams shipping fast.",
      features: [
        "Unlimited projects",
        "Custom domains",
        "Priority email support",
        "Team collaboration",
      ],
      ctaLabel: "Start 14-Day Trial",
      ctaHref: "#",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "/month",
      description: "For organizations needing scale and security.",
      features: [
        "Everything in Pro",
        "SSO & SAML authentication",
        "Dedicated account manager",
        "99.9% uptime SLA",
      ],
      ctaLabel: "Contact Sales",
      ctaHref: "/contact",
    },
  ] satisfies PricingTier[],
};

export const faqData = {
  heading: "Frequently Asked Questions",
  items: [
    {
      question: "How do I update the text on this page?",
      answer: "Open src/data/siteContent.ts and edit the exported objects. Every section reads directly from there.",
    },
    {
      question: "Can I connect a headless CMS later?",
      answer: "Yes. Because components only accept props, you can replace the static exports with an API fetch or Astro Content Collection anytime.",
    },
  ] satisfies FaqItem[],
};

// Update these two exports in src/data/siteContent.ts:
export const newsletterData = {
  heading: "Get product updates in your inbox",
  subheading: "No spam—just launch notes and practical tips once a month.",
  placeholder: "you@company.com",
  buttonLabel: "Subscribe",
  privacyNote: "We respect your privacy. Unsubscribe anytime.",
  formAction: "/api/subscribe",
};

export interface SocialLink {
  platform: string;
  href: string;
}

export const footerData = {
  copyright: `© ${new Date().getFullYear()} Acme Inc. All rights reserved.`,
  links: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  socials: [
    { platform: "X / Twitter", href: "https://x.com" },
    { platform: "GitHub", href: "https://github.com" },
    { platform: "LinkedIn", href: "https://linkedin.com" },
  ] satisfies SocialLink[],
};

// Append these new exports to src/data/siteContent.ts:
export const contactPageData = {
  title: "Contact Us — Acme",
  description: "Have a question or want a custom demo? Reach out to our team.",
  heading: "Get in touch",
  subheading: "Fill out the form below and we will get back to you within one business day.",
  email: "eric.abao@gmail.com",
  formAction: "/api/contact",
};

export const legalPagesData = {
  privacy: {
    title: "Privacy Policy — Acme",
    description: "How Acme collects, uses, and protects your information.",
    heading: "Privacy Policy",
    lastUpdated: "December 12, 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "We only collect information you voluntarily provide when subscribing to our newsletter, creating an account, or submitting a contact request.",
      },
      {
        heading: "2. How We Use Information",
        body: "Your email address and contact details are used strictly to deliver requested product updates, respond to inquiries, and improve our service.",
      },
      {
        heading: "3. Your Rights",
        body: "You may unsubscribe from emails at any time or request deletion of your data by contacting hello@example.com.",
      },
    ],
  },
  terms: {
    title: "Terms of Service — Acme",
    description: "Terms and conditions for using Acme.",
    heading: "Terms of Service",
    lastUpdated: "December 12, 2026",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: "By accessing or using our website and services, you agree to be bound by these terms.",
      },
      {
        heading: "2. Use of Service",
        body: "You agree to use the service lawfully and not interfere with the platform's security or availability.",
      },
      {
        heading: "3. Limitation of Liability",
        body: "The service is provided on an 'as-is' basis without warranties of any kind to the fullest extent permitted by law.",
      },
    ],
  },
};

import northstarLogo from "../assets/logos/northstar.svg";
import veloceLogo from "../assets/logos/veloce.svg";
import kinetixLogo from "../assets/logos/kinetix.svg";
import strataLogo from "../assets/logos/strata.svg";

export interface LogoItem {
  name: string;
  logo?: ImageMetadata; // Use real SVG/PNG logo when available
  badgeText?: string;   // Fallback wordmark while drafting
  href?: string;        // Optional link to case study or partner site
}

export const logoCloudData = {
  heading: "Trusted by fast-moving product teams",
  logos: [
    { name: "Northstar", logo: northstarLogo, href: "https://example.com" },
    { name: "Veloce", badgeText: "VELOCE" },
    { name: "Kinetix", badgeText: "KINETIX" },
    { name: "Strata", badgeText: "STRATA" },
    { name: "Lumina", badgeText: "LUMINA" },
    { name: "Basecamp Labs", badgeText: "BASECAMP" },
  ] satisfies LogoItem[],
};


// import type { ImageMetadata } from "astro";
// Optional: import avatar images from src/assets/ when ready
import mayaAvatar from "../assets/avatars/maya.jpg";

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating?: number; // 1 to 5
  avatar?: ImageMetadata;
  initials?: string; // Fallback if no avatar image is provided
}

export const testimonialsData = {
  heading: "Loved by builders",
  subheading: "Swipe or use the arrows to read feedback from teams shipping faster.",
  items: [
    {
      quote: "We went from wireframes to a live campaign page in an afternoon without touching CSS.",
      author: "Maya Lin",
      role: "Head of Growth",
      company: "Northstar",
      rating: 5,
      initials: "ML",
      avatar: mayaAvatar,
    },
    {
      quote: "Having all copy in one TypeScript file makes copywriting reviews effortless.",
      author: "Jordan Rivera",
      role: "Founder",
      company: "Veloce",
      rating: 5,
      initials: "JR",
    },
    {
      quote: "Our Lighthouse performance score hit 100 out of the box.",
      author: "Samir Patel",
      role: "Lead Engineer",
      company: "Kinetix",
      rating: 5,
      initials: "SP",
    },
    {
      quote: "Swapping placeholder copy for real launch assets took ten minutes instead of a sprint.",
      author: "Elena Rostova",
      role: "Product Marketing",
      company: "Strata",
      rating: 5,
      initials: "ER",
    },
    {
      quote: "Clean props, zero layout shift, and super easy for our whole team to maintain.",
      author: "Marcus Vance",
      role: "CTO",
      company: "Lumina",
      rating: 5,
      initials: "MV",
    },
  ] satisfies TestimonialItem[],
};
