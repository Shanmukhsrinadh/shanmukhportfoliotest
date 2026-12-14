import trCarsPreview from "@/assets/TRSelfdrivecarspreview.webp";
import cgrsCaseStudy from "@/assets/cgrs-case-study.webp";
import trCarsCaseStudy from "@/assets/tr-cars-case-study.webp";

export interface PortfolioProject {
  id: number;
  category: "Design" | "Development" | "WordPress";
  landingCategory: "Design" | "Development";
  discipline: string;
  title: string;
  role: string;
  deliverables: string;
  summary: string;
  caseStudy: string;
  image: string;
  caseStudyImage?: string;
  fallbackImage?: string;
  link: string;
  status?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    category: "Design",
    landingCategory: "Design",
    discipline: "Figma Product Design",
    title: "Timber Oak",
    role: "UI/UX Designer",
    deliverables: "User Flow · Design System · Figma Prototype",
    summary:
      "Crafted a calm, tactile shopping experience for bespoke timber furniture—pairing generous product photography with intuitive room filtering and friction-free checkout.",
    caseStudy:
      "Designed an end-to-end e-commerce product experience for bespoke handcrafted timber furniture in Figma. Built a modular component library, editorial room-based discovery flows, clear wood finish selectors, and a streamlined checkout experience focused on visual calm and effortless navigation.",
    image: "https://i.ibb.co/VcsX0wHG/Untitled-1.jpg",
    link: "https://www.figma.com/proto/ac8saGZ1ybu6zHQljHKavE/Untitled?node-id=15-1430",
  },
  {
    id: 2,
    category: "Design",
    landingCategory: "Design",
    discipline: "Fintech Mobile UI",
    title: "M-Wallet",
    role: "Product Designer",
    deliverables: "Mobile UI · Information Architecture · Prototype",
    summary:
      "Reimagined everyday peer payments with high-contrast balance visibility, two-tap transfers, and calm confirmation feedback built around instant user trust.",
    caseStudy:
      "Created a mobile-first digital wallet prototype designed to reduce friction in everyday peer-to-peer transfers and expense tracking. Focused on crisp hierarchy, rapid two-tap payment flows, scannable transaction history, and reassuring micro-interactions.",
    image:
      "https://shanmukhsrinadh.github.io/Shannuportfolio/img/M-wallet%20mockup%20screen%20figma.png",
    link: "https://www.figma.com/proto/H5oV9PNMpZlcCDqE7dnHLh/Shanmukh-srinadh-9550563283-?node-id=9-617",
  },
  {
    id: 6,
    category: "Development",
    landingCategory: "Development",
    discipline: "Corporate Web Build",
    title: "Tarak Constructions",
    role: "Design & Development",
    deliverables: "Corporate Site · Project Gallery · Performance",
    summary:
      "Designed and developed a responsive corporate website for a growing construction firm in Visakhapatnam, highlighting completed builds, structural expertise, and direct client inquiries.",
    caseStudy:
      "Designed and developed a responsive corporate website for a growing construction startup in Visakhapatnam. Built a professional online presence to showcase construction services, completed projects, and company expertise while strengthening brand identity, improving customer engagement, and increasing business visibility across digital platforms.",
    image: "https://i.ibb.co/XkYFbh16/Screenshot-2026-05-28-225812.png",
    link: "https://tarakconstructions.in/",
  },
  {
    id: 5,
    category: "Development",
    landingCategory: "Development",
    discipline: "Interactive Showcase",
    title: "CGRS Elite Events",
    role: "Design & Development",
    deliverables: "Brand Showcase · Responsive UI · Live Launch",
    summary:
      "Engineered a visual-forward showcase capturing luxury celebrations, curated event packages, and direct booking inquiries across desktop and mobile.",
    caseStudy:
      "Designed and engineered an immersive digital showcase for luxury weddings and bespoke corporate celebrations. Paired high-impact photography, curated service tiers, and smooth responsive layouts with quick WhatsApp and inquiry pathways for prospective clients.",
    image: "https://i.ibb.co/8nHynYTq/Screenshot-2026-04-12-023321.png",
    caseStudyImage: cgrsCaseStudy,
    link: "https://www.cgrselite.com/",
  },
  {
    id: 3,
    category: "Development",
    landingCategory: "Development",
    discipline: "Brand & Commerce Web",
    title: "Sri Lakshmi Oil Mills",
    role: "Design & Development",
    deliverables: "Brand Web · Responsive UI · Production Launch",
    summary:
      "Built an authentic digital storefront spotlighting purity, wood-pressed extraction, and effortless product inquiries for regional and wholesale buyers.",
    caseStudy:
      "Created a trustworthy brand and product website highlighting traditional cold-pressed and wood-pressed edible oils. Structured clear product details, quality storytelling, and seamless wholesale and retail contact touchpoints across mobile and desktop viewports.",
    image: "https://i.ibb.co/xqGDGn00/Screenshot-2026-05-26-204433.png",
    link: "https://srilakshmioilmills.in/",
  },
  {
    id: 7,
    category: "Development",
    landingCategory: "Development",
    discipline: "Web Application",
    title: "Vaijayanta",
    role: "UI/UX & Frontend",
    deliverables: "Web Experience · Modular UI · GitHub Pages",
    summary:
      "An ongoing web build blending expressive editorial typography with modular UI components and fast client-side navigation.",
    caseStudy:
      "An active frontend exploration combining crisp editorial typography, modular component architecture, and responsive motion choreography to deliver fast, engaging storytelling in the browser.",
    image: "https://i.ibb.co/fzRdRT04/Screenshot-2026-04-12-120523.png",
    link: "https://shanmukhsrinadh.github.io/Vaijayanta/",
    status: "Coming Soon",
  },
  {
    id: 8,
    category: "Development",
    landingCategory: "Development",
    discipline: "Booking Platform UI",
    title: "TR Self Drive Cars",
    role: "Design & Development",
    deliverables: "Booking UX · Fleet Showcase · Responsive Frontend",
    summary:
      "Built a conversion-focused self-drive car rental web experience allowing travelers to browse available vehicles, compare transparent daily tariffs, and initiate bookings rapidly from mobile devices.",
    caseStudy:
      "Designed and developed a modern, responsive car rental website for TR Self Drive Cars, focusing on creating a professional digital presence and simplifying the vehicle rental experience.\n\nThe project combines a clean, minimal visual identity with intuitive navigation, vehicle listings, structured content, and convenient booking inquiries through WhatsApp and direct calls.\n\nManaged the end-to-end design and development process, including requirement gathering, visual design, frontend implementation, responsive optimization, and deployment.\n\nThe website was designed to enhance brand credibility, improve customer engagement, and provide a seamless browsing experience across desktop and mobile devices.",
    image: "https://i.ibb.co/6JXnC0Hx/Screenshot-2026-08-06-210855.webp",
    caseStudyImage: trCarsCaseStudy,
    fallbackImage: trCarsPreview,
    link: "https://shanmukhsrinadh.github.io/TRSelfdrivecars/",
    status: "Coming Soon",
  },
  {
    id: 9,
    category: "WordPress",
    landingCategory: "Development",
    discipline: "WordPress CMS",
    title: "Maply Travel",
    role: "WordPress Design",
    deliverables: "Custom Theme · CMS Architecture · Visual Storytelling",
    summary:
      "Built an inviting travel publication and destination hub in WordPress with structured guides, editorial pacing, and clean mobile navigation.",
    caseStudy:
      "Architected and styled a custom WordPress travel publication featuring curated destination guides, structured editorial taxonomies, and an inviting visual layout optimized for readability on every screen.",
    image: "https://i.ibb.co/tPxf2Tmt/Wordpress-static.png",
    link: "https://dev-sweb1.pantheonsite.io/",
  },
  {
    id: 10,
    category: "WordPress",
    landingCategory: "Development",
    discipline: "WooCommerce Storefront",
    title: "Gadgets WooCommerce",
    role: "WooCommerce Dev",
    deliverables: "WooCommerce Store · Catalog UX · Checkout Flow",
    summary:
      "Configured and styled a responsive e-commerce store featuring clean category filtering, product specs, and streamlined checkout.",
    caseStudy:
      "Set up and customized a full-featured WooCommerce storefront for consumer electronics, emphasizing clear product comparisons, category filtering, cart interactions, and an intuitive checkout flow.",
    image: "https://i.ibb.co/TMBYjY2q/Woo-com.png",
    link: "https://dev-wp02woocom.pantheonsite.io/",
  },
];
