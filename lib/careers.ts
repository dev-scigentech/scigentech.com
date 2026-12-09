import { ESPA_INFO_URL, ESPA_LOGO_EN } from "@/lib/espa"

export type ProjectId = "eposterslive-pro" | "bavaid" | "sympose"

export type CareerProject = {
  id: ProjectId
  name: string
  description: string
  logo: { src: string; alt: string }
  fundingSentence: string
  url: string
}

export type Position = {
  code?: string
  title: string
  project: ProjectId
  location: string
  type: string
  about: string
  responsibilities: string[]
  requirements: string[]
  niceToHave: string[]
  status: "active" | "archived"
}

export const APPLY_EMAIL = "info@scigentech.com"

export const HIRING_INTRO =
  "SciGen Technologies S.A. is hiring researchers for three EU co-funded research and innovation projects. All positions are based at our headquarters in Xanthi, Greece."

const COMPETITIVENESS_LOGO = { src: ESPA_LOGO_EN.src, alt: ESPA_LOGO_EN.alt }

const GENERIC_ESPA_LOGO = {
  src: "/espa/espa-logos-generic-en.png",
  alt: "Co-funded by the European Union – ESPA 2021-2027",
}

export const CAREER_PROJECTS: CareerProject[] = [
  {
    id: "eposterslive-pro",
    name: "ePostersLive Pro",
    description:
      "Next-generation SaaS platform for managing ePosters and scientific presentations at in-person, virtual and hybrid conferences.",
    logo: COMPETITIVENESS_LOGO,
    fundingSentence:
      "Co-financed by the European Union and Greek national funds through the Program COMPETITIVENESS under the call RESEARCH – INNOVATE (project code: ΕΚΠΑΡ01-0053732).",
    url: ESPA_INFO_URL,
  },
  {
    id: "bavaid",
    name: "BAVaiD",
    description:
      "Early diagnosis of Bicuspid Aortic Valve with explainable AI, from simple echocardiographic images. Coordinated by SciGen with Papageorgiou General Hospital of Thessaloniki and Athena Research Center.",
    logo: COMPETITIVENESS_LOGO,
    fundingSentence:
      "Co-financed by the European Union and Greek national funds through the Program COMPETITIVENESS under the call RESEARCH – INNOVATE (project code: ΕΚΠΑΡ02-0076377).",
    url: ESPA_INFO_URL,
  },
  {
    id: "sympose",
    name: "Sympose",
    description:
      "SaaS platform that brings every stage of a scientific conference into one place: submissions and review, registration, program, presentations, sponsors and analytics, with AI-powered features.",
    logo: GENERIC_ESPA_LOGO,
    fundingSentence:
      "Co-funded by the European Union (European Regional Development Fund) through the Programme \u201CEastern Macedonia and Thrace\u201D 2021-2027 (project code: ΠΑΜΘΡ05-0162478).",
    url: ESPA_INFO_URL,
  },
]

const XANTHI = "Xanthi, Greece"
const RESEARCHER_TYPE = "Full or part time · Fixed-term"

export const POSITIONS: Position[] = [
  {
    code: "EPL-R1",
    title: "Researcher – Software Engineering",
    project: "eposterslive-pro",
    location: XANTHI,
    type: RESEARCHER_TYPE,
    status: "active",
    about: "Design and build the next generation of the ePostersLive platform as a fully automated, multilingual SaaS.",
    responsibilities: [
      "Develop backend services and APIs",
      "Build real-time presentation and display features",
      "Implement multilingual and sponsor-visibility modules",
      "Contribute to architecture, testing and technical documentation",
      "Take part in usability tests with conference organizers",
    ],
    requirements: [
      "Degree in Computer Science, Software Engineering or related field",
      "Solid experience with a modern backend stack and relational databases",
      "Experience with web frontends",
      "Experience in R&D or software product development",
      "Good English",
    ],
    niceToHave: [
      "Cloud/SaaS deployment",
      "Real-time systems (WebSockets)",
      "Experience with event or conference software",
    ],
  },
  {
    code: "EPL-R2",
    title: "Researcher – Product, Marketing & Operations",
    project: "eposterslive-pro",
    location: XANTHI,
    type: RESEARCHER_TYPE,
    status: "active",
    about: "Connect the platform's development with conference organizers' needs and prepare its market launch.",
    responsibilities: [
      "Analyze user and market needs",
      "Organize usability tests and pilots with organizers",
      "Prepare the go-to-market and commercialization strategy",
      "Produce product documentation and dissemination material",
      "Support project reporting",
    ],
    requirements: [
      "Degree in Business, Marketing, Management or related field",
      "Experience in product marketing, market research or operations for a tech product",
      "Strong writing skills in English and Greek",
      "Ability to work with technical teams",
    ],
    niceToHave: ["B2B SaaS experience", "Knowledge of the scientific events industry"],
  },
  {
    code: "BAV-R1",
    title: "Researcher – AI / Medical Imaging",
    project: "bavaid",
    location: XANTHI,
    type: RESEARCHER_TYPE,
    status: "active",
    about: "Develop explainable AI models that detect Bicuspid Aortic Valve from echocardiographic images.",
    responsibilities: [
      "Build data pipelines for ultrasound images with our clinical partner",
      "Design, train and evaluate deep learning models",
      "Apply explainable AI methods",
      "Integrate models into a usable tool",
      "Document methods and results",
    ],
    requirements: [
      "Degree (MSc or PhD preferred) in Computer Science, Electrical/Biomedical Engineering or related field",
      "Hands-on experience with deep learning (PyTorch or TensorFlow)",
      "Experience with image analysis",
      "Research experience",
      "Good English",
    ],
    niceToHave: ["Medical imaging or ultrasound experience", "Explainable AI", "Publications"],
  },
  {
    code: "BAV-R2",
    title: "Researcher – Research Operations & Dissemination",
    project: "bavaid",
    location: XANTHI,
    type: RESEARCHER_TYPE,
    status: "active",
    about: "Keep a three-partner research project on track and make its results visible.",
    responsibilities: [
      "Coordinate work and communication with the hospital and research center partners",
      "Support data management and data protection (GDPR) procedures",
      "Track deliverables and prepare project reports",
      "Plan dissemination and communication activities",
    ],
    requirements: [
      "Degree in a relevant field (life sciences, engineering, management or communication)",
      "Experience in research project management or coordination",
      "Strong organizational skills",
      "Strong writing skills in English and Greek",
    ],
    niceToHave: [
      "Experience with EU-funded or clinical research projects",
      "Knowledge of GDPR for health data",
    ],
  },
  {
    code: "SYM-R1",
    title: "Researcher – Full-Stack & AI Engineering",
    project: "sympose",
    location: XANTHI,
    type: RESEARCHER_TYPE,
    status: "active",
    about: "Build Sympose, a SaaS platform that manages every stage of a scientific conference.",
    responsibilities: [
      "Develop platform modules (submissions and review, registration and payments, program builder, sponsors, analytics)",
      "Design and integrate AI subsystems",
      "Implement privacy and security features",
      "Take part in testing and pilot deployment",
    ],
    requirements: [
      "Degree in Computer Science or related field",
      "Full-stack web development experience",
      "Experience with APIs and databases",
      "R&D or product development experience",
      "Good English",
    ],
    niceToHave: [
      "Applied machine learning / LLM integration",
      "Payment integrations",
      "Security and privacy engineering",
    ],
  },
  {
    code: "SYM-R2",
    title: "Researcher – Marketing & Operations",
    project: "sympose",
    location: XANTHI,
    type: RESEARCHER_TYPE,
    status: "active",
    about: "Take Sympose from prototype to market.",
    responsibilities: [
      "Run market and user research with conference organizers and scientific societies",
      "Organize pilots, webinars and demos",
      "Prepare the commercialization strategy",
      "Produce content, guides and training material",
      "Support project reporting",
    ],
    requirements: [
      "Degree in Marketing, Business, Communication or related field",
      "Experience in marketing or operations for a digital product",
      "Excellent English and Greek",
      "Organizational skills",
    ],
    niceToHave: ["Experience with academic or scientific audiences", "CRM and email campaign tools"],
  },
  {
    title: "Software Developer (Backend / Full Stack)",
    project: "eposterslive-pro",
    location: "Thessaloniki, Greece",
    type: "Part or full time · Contract or fixed-term",
    status: "archived",
    about: "Development and support of ePostersLive Pro platform features, with emphasis on backend and APIs.",
    responsibilities: [],
    requirements: [
      "Degree in Computer Science or related field or equivalent experience",
      "Experience in web application development",
      "Knowledge of backend technologies (e.g., Node.js, PHP, Python or similar)",
    ],
    niceToHave: ["Experience in cloud environments", "Knowledge of REST APIs", "Experience with SaaS platforms"],
  },
  {
    title: "Frontend / UI Developer",
    project: "eposterslive-pro",
    location: "Thessaloniki, Greece",
    type: "Part or full time · Contract or fixed-term",
    status: "archived",
    about: "Design and implementation of user interfaces (UI/UX) for the ePostersLive Pro platform.",
    responsibilities: [],
    requirements: [
      "Experience with HTML, CSS, JavaScript",
      "Experience with modern frameworks (e.g., React, Vue or similar)",
    ],
    niceToHave: ["Experience in responsive design", "Collaboration with backend teams"],
  },
  {
    title: "Technical Support / QA",
    project: "eposterslive-pro",
    location: "Thessaloniki, Greece",
    type: "Part or full time · Fixed-term or contract",
    status: "archived",
    about: "Support for testing, functionality checks, and platform documentation.",
    responsibilities: [],
    requirements: [
      "Basic computer science knowledge",
      "Ability to test applications and record errors",
      "Good knowledge of Greek and English",
    ],
    niceToHave: ["Experience in QA or software support"],
  },
  {
    title: "Administrative / Documentation Support",
    project: "eposterslive-pro",
    location: "Thessaloniki, Greece",
    type: "Part or full time · Fixed-term or contract",
    status: "archived",
    about: "Support for project management, data collection, documentation, and report support.",
    responsibilities: [],
    requirements: [
      "Organizational skills",
      "Good use of MS Office / Google Docs",
      "Ability to maintain files and procedures",
    ],
    niceToHave: [],
  },
]

export function getProject(id: ProjectId): CareerProject {
  const project = CAREER_PROJECTS.find((p) => p.id === id)
  if (!project) throw new Error(`Unknown project: ${id}`)
  return project
}

export function buildApplyHref(position: Position): string {
  const subject = `Application – ${position.code} – ${position.title}`
  const body = "Please attach your CV and a short cover letter."
  return `mailto:${APPLY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
