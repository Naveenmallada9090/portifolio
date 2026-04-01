'use client';

import { motion } from "framer-motion";
import { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      className="glass-effect rounded-lg p-6 hover:glow transition-all duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{ 
        y: -10,
        transition: { duration: 0.2 }
      }}
    >
      <motion.h3 
        className="text-2xl font-semibold mb-2"
        whileHover={{ color: "#a855f7" }}
        transition={{ duration: 0.2 }}
      >
        {project.title}
      </motion.h3>
      <p className="text-gray-400 mb-4">{project.desc}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech, techIndex) => (
          <motion.span
            key={techIndex}
            className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * techIndex }}
            whileHover={{ scale: 1.1 }}
          >
            {tech}
          </motion.span>
        ))}
      </div>
      
      <div className="flex gap-4">
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-400 hover:text-purple-300 transition-colors"
          whileHover={{ scale: 1.1, x: 5 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          GitHub
        </motion.a>
        {project.demo && (
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 transition-colors"
            whileHover={{ scale: 1.1, x: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            Demo
          </motion.a>
        )}
      </div>
    </motion.div>
  );
}
