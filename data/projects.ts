export interface Project {
  title: string;
  desc: string;
  tech: string[];
  github: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "Course Selling App (Backend)",
    desc: "Built scalable backend using Node.js and Express.js with authentication and authorization for users and admins. Designed REST APIs for course and user management with MongoDB integration.",
    tech: ["Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Naveenmallada9090/course-selling-app-backend",
  },
  {
    title: "Solana Wallet Interface (Web3 Project)",
    desc: "Developed Web3 interface for interacting with Solana wallets. Implemented wallet connection and basic blockchain transactions with responsive UI.",
    tech: ["JavaScript", "Solana", "Web3"],
    github: "https://github.com/Naveenmallada9090/solana-wallet-interface",
  },
  {
    title: "Vehicle Management System (Android App)",
    desc: "Developed Android app using Kotlin with authentication system. Created dashboards for vehicle tracking and request handling with backend API integration.",
    tech: ["Kotlin", "Android", "Retrofit"],
    github: "https://github.com/malladanaveen",
  },
];
