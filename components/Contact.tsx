'use client';

import { motion } from "framer-motion";

const contactItems = [
  {
    title: "Email",
    content: "malladanaveen@gmail.com",
    href: "mailto:malladanaveen@gmail.com",
    icon: "✉️",
  },
  {
    title: "Phone",
    content: "+91 7981726692",
    href: "tel:+917981726692",
    icon: "📱",
  },
  {
    title: "GitHub",
    content: "malladanaveen",
    href: "https://github.com/malladanaveen",
    icon: "🐙",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Contact
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-effect rounded-lg p-6 text-center block"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 30px rgba(139, 92, 246, 0.4)",
                y: -5,
              }}
            >
              <motion.div
                className="text-4xl mb-4"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {item.icon}
              </motion.div>
              <motion.h3 
                className="text-xl font-semibold mb-2"
                whileHover={{ color: "#a855f7" }}
              >
                {item.title}
              </motion.h3>
              <p className="text-gray-400 hover:text-purple-300 transition-colors">
                {item.content}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.footer
          className="mt-16 py-8 px-4 text-center text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.p
            whileHover={{ color: "#a855f7" }}
          >
            © 2024 Mallada Naveen. All rights reserved.
          </motion.p>
        </motion.footer>
      </div>
    </section>
  );
}
