import type { LpContent } from '../../../components/lp/types';

export const gardenMaintenanceContent: LpContent = {
  meta: {
    lp: 'garden-maintenance',
    title: 'Regular Garden Maintenance | North Shore & Silverdale',
    description:
      'Regular garden maintenance across Silverdale and the North Shore — weekly, fortnightly, or monthly visits. Get a free quote from Elysion Landscaping.',
    canonical: '/lp/garden-maintenance',
  },
  hero: {
    eyebrow: 'Garden Maintenance',
    title: 'Regular garden maintenance across Silverdale and the North Shore',
    subtitle:
      'Weeding, pruning, hedges, and garden beds — looked after weekly, fortnightly, or monthly by a local Auckland team.',
    background: '/images/maintenance-pg/hedge-trim01.webp',
    backgroundAlt: 'A freshly trimmed tall hedge along a garden border.',
  },
  features: {
    eyebrow: 'What we cover',
    title: 'Everything your garden needs, looked after',
    description:
      'Regular visits that keep your garden tidy, healthy, and easy to enjoy all year.',
    features: [
      {
        icon: 'leaf',
        title: 'Weeding and pruning',
        description: 'Kept on top of at every visit, so the garden never gets away on you.',
      },
      {
        icon: 'hedge',
        title: 'Hedge trimming',
        description: 'Crisp, even hedges shaped to keep their form as they grow.',
      },
      {
        icon: 'plant',
        title: 'Planting and beds',
        description: 'Fresh planting and bed care that keeps borders looking full.',
      },
      {
        icon: 'mower',
        title: 'Lawns and edges',
        description: 'Mown and edged as part of your regular garden visits.',
      },
      {
        icon: 'tools',
        title: 'General maintenance',
        description: 'The ongoing odd jobs that keep a garden in good order.',
      },
    ],
  },
  benefits: {
    eyebrow: 'Why Elysion',
    title: "Maintenance you don’t have to think about",
    benefits: [
      {
        title: 'Reliable, on time, every time',
        description:
          'We turn up when we say we will and keep your garden on a steady schedule.',
      },
      {
        title: 'Auckland-owned, locally based',
        description:
          'A local team that knows North Shore gardens, soils, and seasons.',
      },
      {
        title: 'Tidy site, no surprises on the bill',
        description:
          'We leave the site clean and agree the price up front — no nasty add-ons.',
      },
    ],
  },
  proof: {
    eyebrow: 'What our clients say',
    title: 'Trusted by Auckland homeowners',
    testimonials: [
      {
        quote:
          'Our lawns and hedges have never looked better. They just quietly get it done.',
        author: 'Emily F., Silverdale',
      },
      {
        quote:
          'Same friendly team every visit, always on time. Exactly what we wanted.',
        author: 'Daniel W., Albany',
      },
      {
        quote:
          'They tidied up a badly overgrown garden and now keep it perfect year-round.',
        author: 'Laura K., Whenuapai',
      },
    ],
    images: [
      {
        src: '/images/maintenance-pg/dairy-flat01-wide.webp',
        alt: 'Manicured topiary and planted beds at a Dairy Flat home.',
        caption: 'Topiary & beds',
      },
      {
        src: '/images/maintenance-pg/dairy-flat02.webp',
        alt: 'An Elysion team member trimming a large topiary at a Dairy Flat home.',
        caption: 'Dairy Flat',
      },
      {
        src: '/images/maintenance-pg/hedge-trim01.webp',
        alt: 'A tall trimmed hedge above a clipped low hedge.',
        caption: 'Hedge trimming',
      },
      {
        src: '/images/maintenance-pg/whenuapai01.webp',
        alt: 'Well-kept garden with mown lawn.',
        caption: 'Whenuapai',
      },
    ],
  },
  process: {
    eyebrow: 'How it works',
    title: 'Simple from the first call',
    steps: [
      {
        title: 'Get a quote',
        description:
          "Tell us about your garden and we'll send a clear, fair price.",
      },
      {
        title: 'We agree a plan',
        description:
          'Choose weekly, fortnightly, or monthly visits to suit your garden.',
      },
      {
        title: 'We turn up and do it',
        description:
          'Our team arrives on time, does the work, and leaves it tidy.',
      },
    ],
  },
  pricing: {
    eyebrow: 'Transparent pricing',
    line: 'Fair, upfront pricing with no surprises',
    note: "Every garden is different, so we price each one on its own. Get a free quote and we'll give you a clear number to work with — no obligation.",
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Common questions',
    items: [
      {
        question: 'How much does regular maintenance cost?',
        answer:
          'It depends on the size and condition of the garden, and how often we visit. Send us a few details for a quick, no-obligation quote — we usually price it after a short look at the space.',
      },
      {
        question: 'How often do you visit?',
        answer:
          'We offer weekly, fortnightly, and monthly schedules. You can adjust or pause your schedule whenever you need.',
      },
      {
        question: 'Do you do one-off jobs?',
        answer:
          'We focus on regular garden maintenance, so we don’t take on one-off tidy-ups or single lawn mows.',
      },
      {
        question: 'What areas do you cover?',
        answer:
          "We cover Silverdale and the wider North Shore. If you're nearby, just ask and we'll let you know.",
      },
      {
        question: 'Are you insured?',
        answer:
          "Yes — Elysion Landscaping is fully insured, so you're covered for the work we carry out on your property.",
      },
    ],
  },
  finalCta: {
    title: 'Ready for a tidier garden?',
    subtitle:
      'Get a free quote today and let a reliable local team take garden maintenance off your plate.',
  },
};
