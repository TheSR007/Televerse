"use client"

import { motion } from "framer-motion"
import { Trophy, Users, Zap, Globe } from "lucide-react"

const highlights = [
  {
    icon: Users,
    number: "5000+",
    label: "Participants",
    color: "#00F0FF",
  },
  {
    icon: Zap,
    number: "50+",
    label: "Workshops",
    color: "#FCEE09",
  },
  {
    icon: Trophy,
    number: "$100K",
    label: "Prize Pool",
    color: "#FF003C",
  },
  {
    icon: Globe,
    number: "30+",
    label: "Countries",
    color: "#55ead4",
  },
]

export function EventHighlights() {
  return (
    <section id="highlights" className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {highlights.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring" }}
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              className="relative group"
            >
              <div
                className="bg-[#050A0E]/80 backdrop-blur-sm border-2 rounded-lg p-8 text-center hover:shadow-2xl transition-all duration-300"
                style={{
                  borderColor: item.color,
                  boxShadow: `0 0 20px ${item.color}40`,
                }}
              >
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                  className="inline-block mb-4"
                >
                  <Icon className="w-16 h-16 mx-auto" style={{ color: item.color }} />
                </motion.div>

                <motion.div
                  initial={{ scale: 1 }}
                  whileInView={{ scale: [1, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  className="text-5xl font-bold font-mono mb-2"
                  style={{
                    color: item.color,
                    textShadow: `0 0 20px ${item.color}`,
                  }}
                >
                  {item.number}
                </motion.div>

                <p className="text-[#FAFAFA] font-mono text-lg">{item.label}</p>

                {/* Animated corner accents */}
                <div
                  className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ borderColor: item.color }}
                />
                <div
                  className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ borderColor: item.color }}
                />
                <div
                  className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ borderColor: item.color }}
                />
                <div
                  className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ borderColor: item.color }}
                />
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
