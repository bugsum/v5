import { Briefcase, Home, Mail, User } from "lucide-react";
import type { DockItem, Project } from "./types";

export const dockItems: DockItem[] = [
  { name: "Home", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: Briefcase },
  { name: "About", href: "/about", icon: User },
  { name: "Contact", href: "/contact", icon: Mail },
];

export const projects: Project[] = [
  {
    title: "E-commerce Platform",
    description:
      "A full-featured e-commerce platform with user authentication, product management, and payment integration.",
    image: "https://picsum.photos/300/200",
    tags: ["React", "Node.js", "Stripe"],
    category: "React",
  },
  {
    title: "Social Media App",
    description:
      "A social media application with user profiles, posts, and real-time updates using WebSockets.",
    image: "https://picsum.photos/300/200",
    tags: ["Next.js", "Firebase", "Tailwind CSS"],
    category: "Next.js",
  },
  {
    title: "Weather App",
    description:
      "A weather application that provides real-time weather information based on user location or search.",
    image: "https://picsum.photos/300/200",
    tags: ["React Native", "Expo", "OpenWeather API"],
    category: "Mobile",
  },
];
