// All portfolio copy lives here, so updating the site never means touching layout code.
import schwab from "../images/schwab.png";
import sandP from "../images/SandP.png";
import clownImg from "../images/clownchat.png";
import nvPic from "../images/nvicon.png";
import rubixPic from "../images/rubixPic.png";
import surveyPic from "../images/survey.jpg";
import todoPic from "../images/todo.png";
import peace from "../images/peace5.jpeg";
import davito from "../images/davito.png";
import nadaMain from "../images/nadanew.png";
import getjob from "../images/getjob.jpg";

export const profile = {
  name: "Paul Enwerem",
  role: "Founder and CEO @ NV",
  highlight: "JavaScript Creator & Full-Stack Software Developer",
  tagline: "currently building Nkechukwu's Vision LTD (NV).",
  phone: "(437) 605-8812",
  phoneHref: "tel:4376058812",
  email: "paulthechampion28@gmail.com",
  socials: {
    github: "https://github.com/paulthechampion",
    twitter: "https://twitter.com/fal2ememorie2",
    linkedin: "https://www.linkedin.com/in/paul-enwerem-9a307518b/"
  }
};

export const stats = [
  { value: "2018", label: "Writing code since" },
  { value: "7+", label: "Years building for the web" },
  { value: "11", label: "Projects shipped and in progress" },
  { value: "14", label: "Person Agile team, Schwab.com" }
];

export const experience = [
  {
    period: "Now",
    title: "Founder & CEO",
    company: "NV · Nkechukwu's Vision LTD",
    link: "https://www.nv.luxury",
    points: [
      "Building NV, a mobile marketplace where creators auction and sell art and jewellery.",
      "Own the product end to end: React Native and Expo mobile app, React web app, and a Node.js, Express and MongoDB backend."
    ],
    tags: ["React Native", "Expo", "React", "Node.js", "Express", "MongoDB"]
  },
  {
    period: "2021 — 2024",
    title: "Software Developer",
    company: "S&P Global (IHS Markit)",
    link: "https://www.spglobal.com/en/",
    points: [
      "Member of a 14-person Agile team building and maintaining Schwab.com's investment research tools.",
      "Shipped new features including Stock and ETF charts, a Funds Compare tool and financial planning calculators.",
      "Improved accessibility toward WCAG 2.0 recommendations for a more inclusive experience.",
      "Fixed bugs and improved customer interactions using C#, Vue.js, Node.js and Jest unit tests."
    ],
    tags: ["C#", "Vue.js", "Node.js", "Jest", "WCAG 2.0", "Bitbucket", "Jenkins", "Jira"]
  },
  {
    period: "2020 — 2021",
    title: "Software Developer",
    company: "Davito Immigration Services",
    link: "https://davito-5ce982e3b333.herokuapp.com",
    points: [
      "Led a team of five (developers, a UI/UX designer, a QA tester and a project manager) to build the company's website.",
      "Made the immigration process to Canada easier to understand by showcasing services and certifications clearly.",
      "Built on the MERN stack from Figma designs; managed deployment on Heroku and GoDaddy with SSL, and Git for version control."
    ],
    tags: ["MongoDB", "Express", "React", "Node.js", "Figma", "Heroku"]
  }
];

export const services = [
  { key: "ecommerce", title: "E-commerce websites", desc: "Online stores with payments, inventory and order management." },
  { key: "landing", title: "Business landing pages", desc: "Fast, polished pages that turn visitors into customers." },
  { key: "custom", title: "Custom web applications", desc: "Dashboards, portals and tools built around how your business works." },
  { key: "ai", title: "Artificial intelligence", desc: "AI features like matching, writing assistants and automation." },
  { key: "uiux", title: "UI/UX design", desc: "Clean, accessible interfaces designed before a line of code is written." },
  { key: "seo", title: "Search engine optimization", desc: "Technical SEO so the right people can find you." },
  { key: "hosting", title: "Domains and hosting", desc: "Registration, deployment, SSL and ongoing hosting handled for you." },
  { key: "logo", title: "Logo design", desc: "A simple, memorable mark for your brand." },
  { key: "social", title: "Google & Facebook business setup", desc: "Business profiles set up so customers can find and trust you." }
];

export const skillGroups = [
  { title: "Languages", items: ["JavaScript", "HTML5", "CSS3", "C#"] },
  { title: "Frontend", items: ["React", "React Native", "Vue.js", "Redux", "jQuery", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express", "MongoDB", "Socket.IO", "Passport.js", "REST APIs"] },
  { title: "AI", items: ["Google Gemini API", "LLM prompt design", "AI-assisted workflows"] },
  { title: "Cloud & DevOps", items: ["Amazon Web Services", "Heroku", "Jenkins", "Git", "Bitbucket"] },
  { title: "Practices & Tools", items: ["Agile / Scrum", "Jira", "Jest", "WCAG accessibility", "Visual Studio", "Figma"] }
];

// type: "website" | "webapp" | "mobile"  ·  status: "live" | "building" | "soon"
export const projects = [
  {
    name: "NV",
    img: nvPic,
    logo: true, // square logo: show it whole instead of cropping
    type: "mobile",
    status: "building",
    link: "https://www.nv.luxury",
    words: "A mobile app that lets creators auction or sell art and jewellery. Currently in development and launching soon.",
    skills: ["React Native", "Expo", "React", "Node.js", "Express", "MongoDB"]
  },
  {
    name: "S&P Global",
    img: sandP,
    type: "website",
    status: "live",
    link: "https://www.spglobal.com/en/",
    words: "IHS Markit, an information services provider headquartered in London, merged with S&P Global in 2022. I worked here full time, mainly with JavaScript and C#.",
    skills: ["Vue.js", "Node.js", "C#", "HTML", "CSS"]
  },
  {
    name: "Schwab.com",
    img: schwab,
    type: "webapp",
    status: "live",
    link: "https://www.schwab.com/",
    words: "Schwab offers banking, investing, consulting and wealth management to retail and institutional clients. At IHS Markit, I was part of the team that built and maintained the research tools section of Schwab's web application.",
    skills: ["Vue.js", "Node.js", "C#", "HTML", "CSS"]
  },
  {
    name: "GetJob.ca",
    img: getjob,
    type: "webapp",
    status: "soon",
    link: "", // add https://getjob.ca once it's deployed
    words: "An AI-powered job search platform for Canadian job seekers. It pulls live postings from job boards and company career pages, scores each one against your resume, writes a tailored resume and cover letter for every application, applies to no-login company forms, and coaches you for interviews with AI feedback.",
    skills: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Google Gemini", "Puppeteer"]
  },
  {
    name: "PeaceMaker Autos LTD",
    img: peace,
    type: "website",
    status: "live",
    link: "https://www.peacemakerautos.com/",
    github: "https://github.com/paulthechampion/peacemaker",
    words: "A clean landing and contact website for PeaceMaker Autos LTD, a one-stop shop for quality used cars and premium parts, specializing in the acquisition, salvage, refurbishment and sale of top-tier automotive components.",
    skills: ["React", "Node.js", "JavaScript", "CSS"]
  },
  {
    name: "Clown Chat",
    img: clownImg,
    type: "webapp",
    status: "live",
    link: "https://clownchat-4d7596ea71a2.herokuapp.com",
    github: "https://github.com/paulthechampion/ClownChat",
    words: "A comical real-time messaging app built with Express, Node.js, the EJS view engine and Socket.IO.",
    skills: ["Node.js", "Express", "Socket.IO", "MongoDB", "EJS"]
  },
  {
    name: "Read Rubixx",
    img: rubixPic,
    type: "webapp",
    status: "live",
    link: "https://rubix-1ac5f63cb7fb.herokuapp.com",
    github: "https://github.com/paulthechampion/rubix",
    words: "A full-stack online library that stores authors and their books and lets readers open books right in the browser, using PDF.js.",
    skills: ["Node.js", "Express", "MongoDB", "PDF.js", "EJS"]
  },
  {
    name: "Davito Immigration Services",
    img: davito,
    type: "website",
    status: "live",
    link: "https://davito-5ce982e3b333.herokuapp.com",
    github: "https://github.com/paulthechampion/Davito-services",
    words: "Website for a Canadian immigration company that helps people move to Canada and manage their status and immigration needs.",
    skills: ["React", "Node.js", "Express", "JavaScript"]
  },
  {
    name: "NADA Create",
    img: nadaMain,
    type: "webapp",
    status: "building",
    link: "https://nada-a2b520902894.herokuapp.com",
    github: "https://github.com/paulthechampion/nada-create",
    words: "An e-commerce store for sportswear, especially soccer kits, with Paystack payments. Currently being fully rebuilt.",
    skills: ["React", "Redux", "Node.js", "Express", "MongoDB", "Passport.js"]
  },
  {
    name: "Emaily",
    img: surveyPic,
    type: "webapp",
    status: "live",
    link: "https://emailyy-ccee99329400.herokuapp.com",
    github: "https://github.com/paulthechampion/email-list",
    words: "A survey service that sends surveys to a list of emails and collects feedback, with Stripe payments and SendGrid email delivery.",
    skills: ["React", "Redux", "Node.js", "Express", "MongoDB", "Stripe", "SendGrid"]
  },
  {
    name: "Todo App",
    img: todoPic,
    type: "webapp",
    status: "live",
    link: "https://xtodox-4eec1b19854a.herokuapp.com/signin",
    github: "https://github.com/paulthechampion/todoApp",
    words: "A full-stack to-do app that saves tasks and organizes them in a clear table.",
    skills: ["React", "Node.js", "Express", "MongoDB"]
  }
];
