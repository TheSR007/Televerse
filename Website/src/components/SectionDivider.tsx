"use client"

import { motion } from "framer-motion"

interface SectionDividerProps {
  color?: string
}

export function SectionDivider({ color = "hsl(var(--cyber-cyan))" }: SectionDividerProps) {
  return (
    <div className="relative w-full my-16">
      {/* Main container */}
      <div className="flex items-center justify-center">
        {/* Left line segment */}
        <motion.div
          className="h-px flex-1"
          style={{ 
            background: `linear-gradient(90deg, transparent, ${color})`,
            opacity: 0.6
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        
        {/* Central cyberpunk element */}
        <div className="relative mx-6">
          {/* Outer glow */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              backgroundColor: color,
              filter: 'blur(8px)',
              opacity: 0.3
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }}
          />
          
          {/* Main circle */}
          <motion.div
            className="relative w-4 h-4 rounded-full border-2 z-10"
            style={{
              borderColor: color,
              backgroundColor: "hsl(var(--cyber-black))",
              boxShadow: `0 0 15px ${color}`
            }}
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear"
            }}
          >
            {/* Inner dot */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full"
              style={{ backgroundColor: color }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              }}
            />
          </motion.div>
          
          {/* Corner accents */}
          <motion.div
            className="absolute -top-1 -left-1 w-2 h-2 border-l border-t"
            style={{ borderColor: color }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
          <motion.div
            className="absolute -top-1 -right-1 w-2 h-2 border-r border-t"
            style={{ borderColor: color }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
          />
          <motion.div
            className="absolute -bottom-1 -left-1 w-2 h-2 border-l border-b"
            style={{ borderColor: color }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
          />
          <motion.div
            className="absolute -bottom-1 -right-1 w-2 h-2 border-r border-b"
            style={{ borderColor: color }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 1.5 }}
          />
        </div>
        
        {/* Right line segment */}
        <motion.div
          className="h-px flex-1"
          style={{ 
            background: `linear-gradient(90deg, ${color}, transparent)`,
            opacity: 0.6
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        />
      </div>
      
      {/* Binary code effect */}
      <motion.div
        className="absolute top-1/2 left-0 right-0 -translate-y-1/2 w-full flex flex-wrap justify-center gap-4 md:gap-8 text-xs font-mono opacity-20 pointer-events-none px-4"
        style={{ color }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.2 }}
        viewport={{ once: true }}
      >
        {Array.from({ length: 16 }, (_, index) => (
          <motion.span
            key={index}
            animate={{ opacity: [0.1, 1, 0.1] }}
            transition={{ 
              duration: 2, 
              repeat: Number.POSITIVE_INFINITY,
              delay: index * 0.2 
            }}
          >
            {Math.random().toString(2).substring(2, 10).padStart(8, '0')}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}