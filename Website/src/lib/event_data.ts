import type { Event } from "./types"

export const EVENTS: Event[] = [
  {
    id: "1",
    title: "IOTrix",
    slug: "iotrix",
    description:
      "A national level IoT hackathon that challenges participants to build innovative hardware-software automation systems. For the first time in Bangladesh, featuring a Shark Tank-style onsite final where teams build and pitch practical IoT solutions.",
    date: "20 Nov 2025",
    time: "8:00 AM - 4:00 PM",
    location: "CUET Premises",
    category: "Techathon",
    registration_link: "https://forms.gle/4x5fFzhMa4p2Lwv66",
    prizepool: "120k",
    image_url: "/iotrix.webp",
    bg_url: "/iotrix_bg.webp",
  },
  {
    id: "2",
    title: "StealthFlags",
    slug: "stealthflags",
    description:
      "A dynamic Capture the Flag (CTF) competition designed to challenge and nurture the next generation of cybersecurity talent. Features challenges in web exploitation, cryptography, reverse engineering, forensics, binary exploitation, OSINT, and more.",
    date: "20 Nov 2025",
    time: "8:00 AM - 4:00 PM",
    location: "CUET Premises",
    category: "CTF",
    registration_link: "https://forms.gle/JB899ot2wsMANyHQ7",
    prizepool: "95k+",
    image_url: "/stealth_flag.webp",
    bg_url: "/stealth_flag_bg.webp",
  },
  {
    id: "3",
    title: "API Avengers",
    slug: "api-avengers",
    description:
      "A Microservice Hackathon where developers, designers, and engineers collaborate to build end-to-end web applications using microservices architecture. Focus on containerization, orchestration, CI/CD pipeline setup, and production-ready delivery.",
    date: "21 Nov 2025",
    time: "8:00 AM - 6:00 PM",
    location: "CUET Premises",
    category: "Hackathon",
    registration_link: "https://forms.gle/hRhseLD6EE17jBRW7",
    prizepool: "70k+",
    image_url: "/api_avengers.webp",
    bg_url: "/api_avengers_bg.webp",
  },
  {
    id: "4",
    title: "AI-FICATION",
    slug: "ai-fication",
    description:
      "An AI hackathon where innovation meets intelligence — AI-FICATION empowers the next generation to redefine what’s possible with AI. Join the hackathon and be part of the movement shaping tomorrow’s intelligent world.",
    date: "22 Nov 2025",
    time: "9:00 AM - 5:00 PM",
    location: "CUET Premises",
    category: "AIQuest",
    registration_link: "https://docs.google.com/forms/d/1Si8Te7tqeR0m2RhewW7bcA8_fumXdl7AsCZfm95h9bM/viewform?pli=1&pli=1&edit_requested=true",
    prizepool: "70k+",
    image_url: "/ai_fication.webp",
    bg_url: "/ai_fication_bg.webp",
  },
  // {
  //   id: "5",
  //   title: "TechTalks",
  //   slug: "techtalks",
  //   description:
  //     "Featuring distinguished speakers from academia, industry, and research sharing insights, experiences, and visions. Foster inspiration and meaningful dialogue while strengthening the bridge between academia and industry.",
  //   date: "2025-11-21",
  //   time: "4:00 PM - 5:00 PM",
  //   location: "Seminar Hall, CUET",
  //   category: "Talk",
  //   max_participants: 500,
  //   image_url: "/placeholder.webp?height=400&width=600",
  // },
  // {
  //   id: "6",
  //   title: "Gaming Tournament",
  //   slug: "gaming-tournament",
  //   description:
  //     "Intra CUET gaming competition featuring FIFA and eFootball. Compete against fellow students in exciting gaming matches and showcase your gaming skills in a friendly competitive environment.",
  //   date: "2025-11-21",
  //   time: "2:00 PM - 6:00 PM",
  //   location: "Gaming Zone, CUET",
  //   category: "Gaming",
  //   max_participants: 200,
  //   image_url: "/placeholder.webp?height=400&width=600",
  // },
  // {
  //   id: "7",
  //   title: "Chess Tournament",
  //   slug: "chess-tournament",
  //   description:
  //     "Strategic chess competition open to all CUET students. Test your tactical skills and compete for the title of chess champion in this classic game of strategy and foresight.",
  //   date: "2025-11-20",
  //   time: "2:00 PM - 5:00 PM",
  //   location: "Common Room, CUET",
  //   category: "Gaming",
  //   max_participants: 300,
  //   image_url: "/placeholder.webp?height=400&width=600",
  // },
  // {
  //   id: "8",
  //   title: "ETE Reunion & Dinner",
  //   slug: "ete-reunion",
  //   description:
  //     "A special gathering for ETE alumni, current students, and faculty. Reconnect with old friends, share experiences, and celebrate the ETE community with dinner and networking opportunities.",
  //   date: "2025-11-21",
  //   time: "6:00 PM - 9:00 PM",
  //   location: "Reunion Area, CUET",
  //   category: "Networking",
  //   image_url: "/placeholder.webp?height=400&width=600",
  // }
]

// Helper function to get event by slug
export function getEventBySlug(slug: string): Event | undefined {
  return EVENTS.find((event) => event.slug === slug)
}

// Helper function to get all events
export function getAllEvents(): Event[] {
  return EVENTS
}