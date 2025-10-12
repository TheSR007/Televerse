"use client"

import { motion } from "framer-motion"
import { Trophy, Users, Zap, Globe } from "lucide-react"

const highlights = [
  {
    icon: Users,
    number: "5000+",
    label: "Participants",
    color: "hsl(var(--cyber-cyan))",
  },
  {
    icon: Zap,
    number: "50+",
    label: "Workshops",
    color: "hsl(var(--cyber-yellow))",
  },
  {
    icon: Trophy,
    number: "$100K",
    label: "Prize Pool",
    color: "hsl(var(--cyber-pink))",
  },
  {
    icon: Globe,
    number: "30+",
    label: "Countries",
    color: "hsl(var(--cyber-cyan2))",
  },
]

export function EventHighlights() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-10" />
      <div className="scan-line absolute inset-0 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-cyber neon-text mb-4">
            EVENT HIGHLIGHTS
          </h2>
          <p className="text-xl text-yellow-400 font-mono neon-text-yellow">By the numbers</p>
        </motion.div>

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
                whileHover={{ 
                  scale: 1.05,
                  y: -5
                }}
                className="relative group"
              >
                <div
                  className="bg-black/40 backdrop-blur-sm border-2 rounded-lg p-8 text-center hover:shadow-2xl transition-all duration-300 neon-border"
                  style={{
                    borderColor: item.color,
                  }}
                >
                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 20,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                    className="inline-block mb-4"
                  >
                    <Icon 
                      className="w-16 h-16 mx-auto" 
                      style={{ color: item.color }} 
                    />
                  </motion.div>

                  <motion.div
                    initial={{ scale: 1 }}
                    whileInView={{ scale: [1, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: index * 0.1 + 0.3, 
                      duration: 0.5,
                      times: [0, 0.5, 1]
                    }}
                    className="text-5xl font-bold font-mono mb-2"
                    style={{
                      color: item.color,
                      textShadow: `
                        0 0 10px ${item.color}80,
                        0 0 20px ${item.color}60,
                        0 0 30px ${item.color}40
                      `,
                    }}
                  >
                    {item.number}
                  </motion.div>

                  <p className="text-cyber-white font-mono text-lg">{item.label}</p>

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

                  {/* Hover glow effect */}
                  <div
                    className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      boxShadow: `0 0 30px ${item.color}40`,
                    }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mt-16"
        >
          <div className="neon-border bg-black/40 backdrop-blur-sm p-8 text-center relative">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400" />

            <h3 className="text-3xl font-cyber text-cyan-400 neon-text mb-6">
              WHY THESE NUMBERS MATTER
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <div className="text-cyan-400 font-mono mb-2">{'>'} SCALE</div>
                <p className="text-cyan-200 text-sm">
                  Join one of the largest tech events with global participation
                </p>
              </div>
              <div>
                <div className="text-cyan-400 font-mono mb-2">{'>'} IMPACT</div>
                <p className="text-cyan-200 text-sm">
                  Be part of a community driving real technological innovation
                </p>
              </div>
            </div>

            <div className="scan-line absolute inset-0 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}