export const PROJECTS_STORAGE_KEY = "portfolio_projects_v4"

const DEFAULT_PROJECTS = [
  {
    slug: "price-pulse",
    year: "2025",
    title: "Price Pulse",
    role: "Final Year Project · Web & Mobile",
    description:
      "Web admin panel and Android app built to track official commodity rates at the Sub Division level in Kotli, AJK. Field officers look up items by ID and check rate updates in real time. I am currently expanding it for my Final Year Project with AI fruit recognition and live fruit and vegetable pricing.",
    features: [
      "Live commodity and produce rate tracking synced between web and Android",
      "AI fruit identification and fresh produce pricing added for my FYP",
      "Admin controls for updating rates with read-only access for field officers",
    ],
    tech: ["React", "Node.js", "MongoDB", "Express", "Expo Go", "AI / ML"],
  },
  {
    slug: "cleanify-store",
    year: "2025",
    title: "Cleanify Store",
    role: "React Web App & Admin Panel",
    description:
      "Cleaning service website built in React for customers in the UK, paired with a separate admin dashboard. Customers can browse cleaning packages and book slots online, while the admin side handles bookings, pricing, and customer inquiries in one place.",
    features: [
      "Customer booking website for residential and commercial UK cleaning services",
      "Dedicated admin dashboard to review, schedule, and manage orders",
      "Responsive layout built for quick mobile and desktop bookings",
    ],
    tech: ["React", "JavaScript", "Node.js", "MongoDB", "CSS"],
  },
  {
    slug: "mg-furniture-store",
    year: "2024",
    title: "MG Furniture Store",
    role: "WordPress E-Commerce",
    description:
      "Online furniture store built on WordPress and WooCommerce for MG Furniture. Includes product categories, price filters, customer reviews, a shopping cart, and order management so the store team can update inventory on their own.",
    features: [
      "Furniture catalog organized by room and category with price filters",
      "WooCommerce cart, checkout, and order tracking",
      "Customer reviews and simple product management inside WordPress",
    ],
    tech: ["WordPress", "WooCommerce", "Elementor", "PHP", "CSS"],
  },
  {
    slug: "text-editor-app",
    year: "2024",
    title: "Text Editor App",
    role: "Web & Mobile App",
    description:
      "Lightweight text editor available on both web and mobile. Users can write, format notes, and keep their documents saved to the cloud so changes stay synced across devices.",
    features: [
      "Formatting controls for headings, bold, italic, and lists",
      "Cloud auto-save backed by MongoDB and Express",
      "Companion mobile app built with Expo Go",
    ],
    tech: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    slug: "task-management-app",
    year: "2023",
    title: "Task Management App",
    role: "Full-Stack Web App",
    description:
      "Task board web app for small teams with user login and live status updates. Team members can create tasks, set priorities, and move work across To Do, In Progress, and Done columns.",
    features: [
      "Board columns for tracking tasks from start to finish",
      "User accounts and login protected with JWT authentication",
      "Live task updates shared across team members",
    ],
    tech: ["React", "Express", "MongoDB", "JavaScript"],
  },
  {
    slug: "price-my-gem",
    year: "2025",
    title: "Price My Gem",
    role: "AI Mobile App",
    description:
      "AI mobile app that evaluates gemstones from photos. Users upload or scan a stone to identify its type, check basic quality factors like color and clarity, and get an estimated market price.",
    features: [
      "Gemstone photo scanning and AI type identification",
      "Quality breakdown covering color, clarity, and cut",
      "Estimated price range with saved lookup history",
    ],
    tech: ["React Native", "AI / ML", "Node.js", "Express", "MongoDB"],
  },
  {
    slug: "find-your-room",
    year: "2025",
    title: "Find Your Room",
    role: "Property Rental Website",
    description:
      "Local property and room rental website built for Kotli, AJK. Landlords can post available rooms, houses, and shops, and tenants can filter listings by area, rent, and basic facilities.",
    features: [
      "Search and filter rooms or houses by Kotli neighborhood and budget",
      "Listing pages with rent details, photos, and amenities",
      "Direct contact options between property owners and tenants",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
]

export function loadProjects() {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY)
    if (!raw) return DEFAULT_PROJECTS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_PROJECTS
  } catch {
    return DEFAULT_PROJECTS
  }
}

export function saveProjects(list) {
  localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(list))
  window.dispatchEvent(new CustomEvent("portfolioprojects", { detail: list }))
  return list
}

export function resetProjects() {
  localStorage.removeItem(PROJECTS_STORAGE_KEY)
  window.dispatchEvent(new CustomEvent("portfolioprojects", { detail: DEFAULT_PROJECTS }))
  return DEFAULT_PROJECTS
}
