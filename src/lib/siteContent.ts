export const siteContent = {
  meta: {
    title: "Ape Logistics",
    description: "End-to-end freight forwarding, warehousing, and supply chain solutions for e-commerce brands and B2B distributors. Transparent tracking, flexible capacity, and responsive support at every mile.",
  },
  
  hero: {
    headline: {
      line1: "Move your goods with confidence.",
      line2: "We handle the complexity.",
    },
    subtext: "End-to-end freight forwarding, warehousing, and supply chain solutions for e-commerce brands and B2B distributors. Transparent tracking, flexible capacity, and responsive support at every mile.",
    cta: {
      primary: "Contact us on WhatsApp",
      primaryUrl: "https://wa.me/1234567890", // Placeholder WhatsApp link
      secondary: "Explore our services",
      secondaryUrl: "#services",
    },
  },
  
  services: {
    eyebrow: "What we do",
    heading: "Complete logistics services for growing businesses",
    subtext: "From first mile to last mile, we've got you covered with flexible solutions that scale with your needs.",
    items: [
      {
        id: "freight",
        icon: "Plane",
        heading: "Freight Forwarding",
        body: "Air, ocean, and ground shipping with customs clearance and full documentation support. We navigate the paperwork so your goods move smoothly across borders.",
      },
      {
        id: "warehousing",
        icon: "Warehouse",
        heading: "Warehousing & Fulfillment",
        body: "Secure storage facilities with inventory management and pick-pack-ship services. Your products are safe, organized, and ready to ship when you need them.",
      },
      {
        id: "lastmile",
        icon: "Truck",
        heading: "Last-Mile Delivery",
        body: "Direct-to-customer and B2B delivery with real-time tracking. Get your products into your customers' hands quickly and reliably.",
      },
      {
        id: "consulting",
        icon: "LineChart",
        heading: "Supply Chain Consulting",
        body: "Route optimization, cost analysis, and logistics planning for growing businesses. We help you make smarter decisions about how you move goods.",
      },
      {
        id: "custom",
        icon: "Settings",
        heading: "Custom Solutions",
        body: "Tailored logistics programs for seasonal surges, special handling, and multi-channel distribution. Every business is different—we build solutions that fit yours.",
      },
    ],
  },
  
  howItWorks: {
    eyebrow: "Our process",
    heading: "From quote to delivery in four clear steps",
    subtext: "We've streamlined logistics so you always know what's happening and when.",
    steps: [
      {
        number: 1,
        icon: "MessageSquare",
        heading: "Share your needs",
        body: "Tell us what you're shipping, where it's going, and when it needs to arrive. Reach out via WhatsApp or our inquiry form.",
      },
      {
        number: 2,
        icon: "FileText",
        heading: "Get your quote",
        body: "We'll analyze your requirements and send you a transparent quote with routing options, timelines, and costs—usually within 24 hours.",
      },
      {
        number: 3,
        icon: "Package",
        heading: "We handle logistics",
        body: "Once you approve, we coordinate pickup, manage customs, arrange storage if needed, and keep everything moving according to plan.",
      },
      {
        number: 4,
        icon: "MapPin",
        heading: "Track and deliver",
        body: "Monitor your shipment in real time through our platform. We notify you at every milestone and ensure on-time delivery to the final destination.",
      },
    ],
  },
  
  whyUs: {
    eyebrow: "Why choose us",
    heading: "Reliable logistics built for modern commerce",
    subtext: "We combine regional expertise with technology that keeps you in control.",
    benefits: [
      {
        icon: "Eye",
        heading: "Real-time visibility",
        body: "Track every shipment through our platform. No guessing, no phone tag—just clear status updates.",
      },
      {
        icon: "Boxes",
        heading: "Flexible capacity",
        body: "Scale up for peak season or special promotions without long-term commitments. We adjust to your volume.",
      },
      {
        icon: "Headphones",
        heading: "Responsive support",
        body: "Reach a real person when you need help. Our operations team responds quickly to keep your goods moving.",
      },
      {
        icon: "Globe2",
        heading: "Regional + international reach",
        body: "Established routes across key markets with customs expertise and local partnerships for smooth delivery.",
      },
    ],
    platform: {
      icon: "Monitor",
      heading: "One platform for all your shipments",
      body: "Manage quotes, bookings, inventory, and tracking from a single dashboard. Integrate with your existing systems via API or use our web portal.",
      features: [
        "Live shipment tracking",
        "Inventory visibility",
        "Document management",
        "Analytics & reporting",
      ],
    },
  },
  
  caseExamples: {
    eyebrow: "Case examples",
    heading: "How we've helped businesses scale",
    subtext: "Real logistics challenges solved for growing companies.",
    cases: [
      {
        company: "E-commerce Fashion Brand",
        challenge: "Seasonal inventory surges during holidays",
        solution: "Flexible warehousing with 3PL fulfillment",
        result: "Scaled from 500 to 5,000 orders/week without delays",
        stat: "10×",
        statLabel: "volume increase",
      },
      {
        company: "Electronics Distributor",
        challenge: "Complex customs for shipments from Asia",
        solution: "End-to-end freight forwarding with documentation",
        result: "Reduced customs delays by 85% and improved delivery predictability",
        stat: "85%",
        statLabel: "faster clearance",
      },
      {
        company: "Health & Beauty Brand",
        challenge: "Multi-channel distribution to retail + direct-to-consumer",
        solution: "Custom routing and last-mile coordination",
        result: "Unified logistics across 3 channels with full visibility",
        stat: "3",
        statLabel: "channels unified",
      },
    ],
  },
  
  contact: {
    eyebrow: "Get in touch",
    heading: "Ready to simplify your logistics?",
    subtext: "Tell us about your shipping needs and we'll send you a quote within 24 hours.",
    cta: "Send us a message on WhatsApp",
    ctaUrl: "https://wa.me/1234567890", // Placeholder WhatsApp link
    altText: "Or drop us an inquiry and we'll reach out to discuss your requirements.",
  },
  
  footer: {
    tagline: "Reliable logistics for modern commerce.",
    copyright: "© 2024 Ape Logistics. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
