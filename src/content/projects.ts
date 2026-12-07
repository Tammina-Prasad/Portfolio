export interface Project {
  title: string;
  category: "fullstack" | "ai";
  tagline: string;
  description: string;
  features: string[];
  tags: string[];
  preview: { label: string; example: string; result: string }[];
  repo: string;
  liveUrl?: string;
  highlight?: string;
}

export const allProjects: Project[] = [
  {
    title: "Regulatory Compliance Checker",
    category: "ai",
    tagline: "AI-assisted contract review",
    description: "A contract analysis tool built during my Infosys Springboard internship to flag clauses for compliance review.",
    features: [
      "Extracts and preprocesses text from uploaded PDFs.",
      "Shows compliance risk assessments in a Streamlit interface."
    ],
    tags: [
      "Python",
      "Streamlit",
      "PDF Processing"
    ],
    repo: "https://github.com/Tammina-Prasad/AI-Powered-Regulatory-Compliance-Checker-for-Contracts",
    highlight: "Applied AI",
    preview: [
      {
        label: "Load sample contract",
        example: "Sample vendor agreement",
        result: "Extracted a data handling clause and a termination clause."
      },
      {
        label: "Review clauses",
        example: "“The vendor may retain customer records as needed.”",
        result: "Flagged for review because the retention period is unspecified."
      },
      {
        label: "Read sample findings",
        example: "Retention period · Follow-up required",
        result: "Ask the contract owner to specify a retention period and document the deletion process."
      }
    ]
  },
  {
    title: "Student Treasures Exchange",
    category: "fullstack",
    tagline: "Marketplace for VIIT students",
    description: "A student marketplace for exchanging textbooks, calculators, electronics, and other college supplies.",
    features: [
      "Supports buying and selling among students.",
      "Restricts access to college-domain email addresses."
    ],
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL",
      "Python"
    ],
    repo: "https://github.com/Tammina-Prasad/Web_Based_Student_Treasures_Exchange_Platform",
    highlight: "Full Stack",
    preview: [
      {
        label: "Browse listings",
        example: "Used scientific calculator · ₹350",
        result: "The listing includes a price, condition, and campus pickup preference."
      },
      {
        label: "View item",
        example: "Condition: good · Pickup: VIIT campus",
        result: "A verified student can contact the seller from the listing."
      },
      {
        label: "Preview inquiry",
        example: "“Is the calculator still available?”",
        result: "The sample inquiry is ready to send in the original marketplace."
      }
    ]
  },
  {
    title: "Face Attendance System",
    category: "ai",
    tagline: "Real-time attendance tracking",
    description: "A desktop application that recognizes faces and records attendance in an Excel workbook.",
    features: [
      "Detects and identifies faces in real time.",
      "Records attendance automatically in Excel."
    ],
    tags: [
      "Python",
      "OpenCV",
      "Tkinter",
      "openpyxl"
    ],
    repo: "https://github.com/Tammina-Prasad/Face_Attendance_System",
    highlight: "Computer Vision",
    preview: [
      {
        label: "Select sample frame",
        example: "Demo frame · Student A",
        result: "A sample detection is ready for the recognition step."
      },
      {
        label: "Simulate recognition",
        example: "Student A · Sample match",
        result: "The simulated result associates the frame with the demo student."
      },
      {
        label: "View attendance row",
        example: "Student A · 09:05 · Present",
        result: "The sample row shows the student, check-in time, and attendance status."
      }
    ]
  },
  {
    title: "Three-Step Authentication",
    category: "fullstack",
    tagline: "Layered sign-in prototype",
    description: "A sign-in prototype that combines passwords, security questions, and face recognition.",
    features: [
      "Combines three verification steps in a single sign-in flow."
    ],
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL"
    ],
    repo: "https://github.com/Tammina-Prasad/Three-Step-Authentication-System",
    highlight: "Authentication",
    preview: [
      {
        label: "Simulate password check",
        example: "Demo account",
        result: "Sample password check passed. The sign-in flow advances to a security question."
      },
      {
        label: "Simulate security question",
        example: "Demo recovery question",
        result: "Sample answer accepted. The sign-in flow advances to face verification."
      },
      {
        label: "Simulate face verification",
        example: "Sample match",
        result: "The demo account reaches the signed-in state after all three checks."
      }
    ]
  }
];
