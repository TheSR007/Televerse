import type { Event } from "./types"

export const EVENTS: Event[] = [
  {
    id: "1",
    title: "AI & Machine Learning Summit",
    slug: "ai-ml-summit",
    description:
      "Dive deep into the world of artificial intelligence and machine learning. Learn from industry experts about the latest trends, tools, and techniques shaping the future of AI.",
    date: "2025-02-15",
    time: "10:00 AM - 6:00 PM",
    location: "Tech Hub Auditorium, Building A",
    category: "Workshop",
    max_participants: 150,
    image_url: "/placeholder.svg?height=400&width=600",
  },
  {
    id: "2",
    title: "Blockchain Revolution Hackathon",
    slug: "blockchain-hackathon",
    description:
      "Join the 48-hour blockchain hackathon where you'll build decentralized applications, explore smart contracts, and compete for amazing prizes. Network with blockchain enthusiasts and industry leaders.",
    date: "2025-02-22",
    time: "9:00 AM - 9:00 PM (2 days)",
    location: "Innovation Lab, Building C",
    category: "Hackathon",
    max_participants: 200,
    image_url: "/placeholder.svg?height=400&width=600",
  },
  {
    id: "3",
    title: "Cloud Computing Masterclass",
    slug: "cloud-computing-masterclass",
    description:
      "Master the fundamentals of cloud computing with hands-on sessions covering AWS, Azure, and Google Cloud Platform. Learn about serverless architecture, containerization, and cloud security.",
    date: "2025-03-05",
    time: "2:00 PM - 8:00 PM",
    location: "Virtual Event (Online)",
    category: "Workshop",
    max_participants: 300,
    image_url: "/placeholder.svg?height=400&width=600",
  },
  {
    id: "4",
    title: "Cybersecurity & Ethical Hacking",
    slug: "cybersecurity-workshop",
    description:
      "Explore the world of cybersecurity and ethical hacking. Learn penetration testing, vulnerability assessment, and how to protect systems from cyber threats in this intensive workshop.",
    date: "2025-03-12",
    time: "11:00 AM - 5:00 PM",
    location: "Security Lab, Building B",
    category: "Workshop",
    max_participants: 100,
    image_url: "/placeholder.svg?height=400&width=600",
  },
  {
    id: "5",
    title: "Web3 & Metaverse Conference",
    slug: "web3-metaverse-conference",
    description:
      "Step into the future with Web3 and the Metaverse. Hear from pioneers building decentralized platforms, virtual worlds, and the next generation of internet technologies.",
    date: "2025-03-20",
    time: "10:00 AM - 7:00 PM",
    location: "Main Auditorium, Building A",
    category: "Conference",
    max_participants: 500,
    image_url: "/placeholder.svg?height=400&width=600",
  },
  {
    id: "6",
    title: "IoT & Smart Devices Workshop",
    slug: "iot-smart-devices",
    description:
      "Build and program IoT devices in this hands-on workshop. Learn about sensors, microcontrollers, connectivity protocols, and how to create smart solutions for real-world problems.",
    date: "2025-03-28",
    time: "1:00 PM - 6:00 PM",
    location: "Maker Space, Building D",
    category: "Workshop",
    max_participants: 80,
    image_url: "/placeholder.svg?height=400&width=600",
  },
]

// Helper function to get event by slug
export function getEventBySlug(slug: string): Event | undefined {
  return EVENTS.find((event) => event.slug === slug)
}

// Helper function to get all events
export function getAllEvents(): Event[] {
  return EVENTS
}
