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
    title: "CodeAtlas",
    category: "ai",
    tagline: "AI assistant for exploring codebases",
    description: "Ask questions about a codebase and get answers grounded in relevant source files.",
    features: [
      "Parses source code with Tree-sitter and retrieves relevant snippets with FAISS.",
      "Uses Groq to answer questions with context from the repository.",
    ],
    tags: ["RAG", "Tree-sitter", "FAISS", "Groq"],
    preview: [],
    repo: "https://github.com/Tammina-Prasad/CodeAtlas",
    liveUrl: "https://codeatlas-4s1m.onrender.com/",
    highlight: "Applied AI",
  },
  {
    title: "Vendor Supplier Connect",
    category: "fullstack",
    tagline: "B2B marketplace with AI-powered product discovery",
    description: "A B2B marketplace for managing catalogs, inventory, and orders, with supplier verification and AI-powered product search.",
    features: [
      "Role-based access, shopping carts, and order management.",
      "Indexed MySQL queries and inventory handling for concurrent orders.",
      "Semantic search with Sentence Transformers and product descriptions generated with Groq.",
    ],
    tags: ["React", "Node.js", "MySQL", "Groq", "Sentence Transformers"],
    preview: [],
    repo: "https://github.com/Tammina-Prasad/Vendor-Supplier-Connect",
    liveUrl: "https://vendor-supplier-connect.onrender.com/",
    highlight: "Full Stack",
  },
  {
    title: "Wall Calendar",
    category: "fullstack",
    tagline: "Web calendar",
    description: "A web-based wall calendar for seeing dates in a monthly layout.",
    features: ["View dates together in a monthly calendar."],
    tags: ["Calendar"],
    preview: [
      {
        label: "View a sample date",
        example: "December 2026",
        result: "Tuesday, December 15 falls in the third week of the month.",
      },
    ],
    repo: "https://github.com/Tammina-Prasad/Wall-calendar",
    highlight: "Calendar",
  },
  {
    title: "Expense Tracker",
    category: "fullstack",
    tagline: "Personal expense tracking",
    description: "A web app for recording expenses and keeping track of spending.",
    features: ["Record expenses and review your spending in one place."],
    tags: ["Personal Finance"],
    preview: [],
    repo: "https://github.com/Tammina-Prasad/expense-tracker",
    liveUrl: "https://expense-tracker-jfzh.vercel.app/",
    highlight: "Expense Tracking",
  },
  {
    title: "Recipe Finder",
    category: "fullstack",
    tagline: "Recipe search and discovery",
    description: "A web app for finding recipes and deciding what to cook.",
    features: ["Search for recipes and browse matching meal ideas."],
    tags: ["Recipe Search"],
    preview: [],
    repo: "https://github.com/Tammina-Prasad/RecipeFinder",
    liveUrl: "https://tammina-recipe-finder.netlify.app/",
    highlight: "Recipe Search",
  },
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
