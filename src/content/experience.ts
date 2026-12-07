interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  bulletPoints?: string[];
  skills: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "AI Intern",
    company: "XTRAGRAD",
    period: "Jun 2026 – Jul 2026",
    type: "Internship",
    summary: "Built a student marks prediction model and CIFAKE, a convolutional neural network that detects AI-generated images.",
    bulletPoints: [
      "Prepared data, trained and evaluated models, and presented the results."
    ],
    skills: [
      "Python",
      "Machine Learning",
      "CNNs"
    ]
  },
  {
    role: "AI Intern",
    company: "Infosys Springboard",
    period: "Nov 2025 – Jan 2026",
    type: "Internship",
    summary: "Developed a contract compliance checker that flags clauses for review.",
    bulletPoints: [
      "Built a pipeline for PDF extraction, text preprocessing, and compliance risk assessment.",
      "Designed a Streamlit interface for uploads, configuration, and results."
    ],
    skills: [
      "Python",
      "Streamlit",
      "Text Processing"
    ]
  },
  {
    role: "Cybersecurity Intern",
    company: "Slash Mark IT Solutions",
    period: "Jun 15 – Jul 15, 2025",
    type: "Internship",
    summary: "Developed encryption tools to protect sensitive text and image data.",
    bulletPoints: [
      "Implemented text and image encryption to help protect data confidentiality and integrity.",
      "Built a keylogging module to study threat behavior and monitor authorized system activity.",
    ],
    skills: ["Python", "Text Encryption", "Image Encryption", "Threat Analysis"],
  },
];
