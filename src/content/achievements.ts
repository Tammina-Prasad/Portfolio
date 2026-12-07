import { profile } from "@/content/profile";
import { Users, Rocket, Trophy, Code2 } from "lucide-react";

export const contributions = [
  {
    title: "OpenAI × NxtWave Buildathon",
    description: "Selected for the State-Level OpenAI × NxtWave Buildathon for developing the AI-based project “Synesthesia Tutor”.",
    type: "Buildathon",
    icon: Rocket,
  },
  {
    title: "SusHacks 2025",
    description: "Top 10 finalist for a face-recognition attendance system.",
    type: "Hackathon",
    icon: Users,
  },
  {
    title: "Code Quest 3.0",
    description: "Received a Merit Certificate in Code Quest 3.0, a coding competition by JNTU-GV, recognizing strong programming and problem-solving skills.",
    type: "Coding Competition",
    icon: Code2,
  },
  {
    title: "PMSS Merit Scholarship",
    description: "Awarded the Prime Minister’s Scholarship Scheme merit scholarship.",
    type: "Scholarship",
    icon: Trophy,
  },
];

export const practiceProfiles = [
  { name: "LeetCode", href: profile.leetcode, headline: "450+ problems solved", detail: "Data structures and algorithms" },
  { name: "TryHackMe", href: profile.tryHackMe, headline: "365+ day streak", detail: "145+ rooms completed" },
];
