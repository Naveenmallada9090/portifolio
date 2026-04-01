'use client';

import { motion } from "framer-motion";

const achievements = [
  {
    emoji: "📜",
    title: "Web Development – INTERNPE",
    description: "Certification in web development fundamentals",
    gradient: "from-yellow-500/20 to-orange-500/20",
  },
  {
    emoji: "🌐",
    title: "Networking Fundamentals – CISCO",
    description: "Certification in computer networking basics",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    emoji: "📊",
    title: "Data Structures & Algorithms – Code Tantra",
    description: "Certification in DSA concepts and problem solving",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    emoji: "💻",
    title: "Java/C++ Programming – GeeksforGeeks",
    description: "Certification in Java and C++ programming",
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    emoji: "⛓️",
    title: "Blockchain Workshops – ICP & Avalanche",
    description: "Workshops on blockchain technology and platforms",
    gradient: "from-red-500/20 to-orange-500/20",
  },
];

export default function Hackathon() {
  return (
    <section id="achievements" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Achievements
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className={`glass-effect rounded-lg p-8 text-center relative overflow-hidden`}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 0 40px rgba(139, 92, 246, 0.4)",
              }}
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} opacity-0 hover:opacity-100 transition-opacity duration-300`} />
              
              <motion.div
                className="relative z-10"
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-6xl mb-4">{achievement.emoji}</div>
              </motion.div>
              
              <motion.h3 
                className="text-xl font-semibold mb-2 relative z-10"
                whileHover={{ color: "#a855f7" }}
              >
                {achievement.title}
              </motion.h3>
              <p className="text-gray-400 relative z-10">
                {achievement.description}
              </p>

              {/* Decorative elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-20 h-20 bg-purple-500/10 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-20 h-20 bg-pink-500/10 rounded-full blur-xl"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.5, 0.3, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5 + 1,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
