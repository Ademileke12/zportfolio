import { Project, Skill, Tool } from './types';
import { 
  Code2, 
  Terminal, 
  Cpu, 
  Globe, 
  Zap, 
  Database, 
  Layout, 
  Smartphone 
} from 'lucide-react';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Neon NFT Marketplace",
    category: "DeFi / Web3",
    description: "A high-speed, gas-optimized NFT marketplace built on Solana with a custom bonding curve mechanism.",
    image: "https://picsum.photos/600/400?random=1",
    link: "#",
    tags: ["React", "Rust", "Solana", "Tailwind"]
  },
  {
    id: 2,
    title: "CyberDAO Governance",
    category: "DAO Tooling",
    description: "Decentralized voting platform offering quadratic voting and on-chain proposal execution.",
    image: "https://picsum.photos/600/400?random=2",
    link: "#",
    tags: ["Next.js", "Ethereum", "Solidity", "Graph Protocol"]
  },
  {
    id: 3,
    title: "MetaVerse Dashboard",
    category: "Analytics",
    description: "Real-time 3D visualization of user assets and land parcels across multiple metaverses.",
    image: "https://picsum.photos/600/400?random=3",
    link: "#",
    tags: ["Three.js", "WebGL", "React", "Node.js"]
  }
];

export const SKILLS: Skill[] = [
  { name: "Frontend Architecture", level: 95, color: "bg-purple-500" },
  { name: "Smart Contracts (Solidity)", level: 85, color: "bg-blue-500" },
  { name: "Animation (GSAP/Framer)", level: 90, color: "bg-green-500" },
  { name: "UI/UX Design", level: 80, color: "bg-pink-500" },
  { name: "Backend (Node/Rust)", level: 75, color: "bg-orange-500" },
];

export const TOOLS: Tool[] = [
  { name: "React", icon: "Code2" },
  { name: "TypeScript", icon: "Terminal" },
  { name: "Next.js", icon: "Globe" },
  { name: "Vite", icon: "Zap" },
  { name: "GraphQL", icon: "Database" },
  { name: "Tailwind", icon: "Layout" },
  { name: "Mobile", icon: "Smartphone" },
  { name: "Web3", icon: "Cpu" },
];

// Helper to get icon component
export const getIcon = (name: string) => {
  switch (name) {
    case 'Code2': return Code2;
    case 'Terminal': return Terminal;
    case 'Globe': return Globe;
    case 'Zap': return Zap;
    case 'Database': return Database;
    case 'Layout': return Layout;
    case 'Smartphone': return Smartphone;
    case 'Cpu': return Cpu;
    default: return Code2;
  }
};