// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import TypeScriptLogo from "./assets/tech_logo/typescript.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import antigravityLogo from "./assets/tech_logo/antigravity.png"

// Education Section Logo's
import ignouLogo from "./assets/education_logo/ignouLogo.png";
import AlmaLogo from "./assets/education_logo/AlmaLogo.png";

// Project Section Logo's
import aiResumeLogo from "./assets/work_logo/AI_resume.png";
import vkitchenLogo from "./assets/work_logo/V-Kitchen.png";
import vCartLogo from "./assets/work_logo/V-Cart.png";
import indoAILogo from "./assets/work_logo/Indo_AI.png";
import linkUpLogo from "./assets/work_logo/LinkUp.png";


export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "TypeScript", logo: TypeScriptLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Next JS", logo: nextjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Antigravity", logo: antigravityLogo }
    ],
  },
];

export const education = [
  {
    id: 0,
    img: ignouLogo,
    collage: "Indira Gandhi National Open University (IGNOU)",
    date: "July 2018 - Dec 2021",
    grade: "Graduation Completed",
    desc: "I completed my Bachelor's degree in Political Science (Honours) from IGNOU. Although my academic background is in Arts, I discovered a deep interest in technology and decided to shift my career towards web development. This transition shows my adaptability and strong determination to learn and grow in the tech field.",
    degree: "Bachelor of Arts - Political Science (Hons)",
  },
  {
    id: 1,
    img: AlmaLogo,
    collage: "AlmaBetter (AlmaBetter Pvt Ltd)",
    date: "Dec 2024 - Jan 2026",
    grade: "Course Completed",
    desc: "I have completed the Full Stack Web Development course from AlmaBetter with a strong focus on Frontend Development. I gained hands-on experience building responsive and user-friendly interfaces using HTML, CSS, JavaScript, React, Next.Js, TypeScript and modern tools like Tailwind CSS and Bootstrap. My strength lies in creating clean, accessible, and visually engaging frontend designs. I am confident in developing high-quality frontend applications that provide great user experience.",
    degree: "Full Stack Web Development (Certification Course)",
  },
];

export const projects = [
  {
    id: 0,
    title: "LinkUp - Anonymous Video Calling App",
    description:
      "Built a real-time, anonymous video calling application that connects users with random peers worldwide for face-to-face conversations. The platform features an instant matchmaking system powered by a Node.js WebSocket server, establishing low-latency peer-to-peer audio and video connections via WebRTC. Users can enhance their chat experience with real-time video filters, interactive floating reactions, image sharing in the live chat window, and random icebreaker prompts. Designed with a premium dark theme, glassmorphic UI, and smooth animations using Framer Motion, it offers a secure, sign-up-free, and fully responsive user experience.",
    image: linkUpLogo,
    tags: ["React.Js", "Next.Js", "Tailwind CSS", "TypeScript", "WebRTC", "WebSockets", "Node.Js", "Framer Motion"],
    github: "https://github.com/vishalsinghrathod/LinkUp-Video-calling-App",
    webapp: "https://link-up-video-calling-app.vercel.app/",
  },

  {
    id: 1,
    title: "Indo AI - Multimodal AI Assistant",
    description:
      "Developed **Indo-AI**, an AI-powered conversational assistant built with React.js and Google Gemini AI. The application enables users to interact through text, voice, and images, providing intelligent real-time responses. Users can type messages, use microphone-based voice input, or upload images directly from their device or camera for AI-powered visual analysis and question answering. The project focuses on delivering a responsive, user-friendly interface and seamless multimodal AI interactions across devices.",

    image: indoAILogo,
    tags: [
      "React.js",
      "JavaScript (ES6+)",
      "Vite",
      "Google Gemini API",
      "React Icons",
      "HTML5",
      "CSS3",
      "Git & GitHub"
    ],
    github: "https://github.com/vishalsinghrathod/Indo-AI",
    webapp: "https://indo-ai.vercel.app/",
  },

  {
    id: 2,
    title: "AI Resume Builder",
    description:
      "Built a modern AI-powered Resume Builder that enables users to create professional resumes using multiple customizable templates. The application allows users to enter personal details, skills, education, work experience, and project information, then instantly preview their resume in real time. Users can choose from different resume designs such as Classic, Modern, Creative, and Professional templates and export their resumes as PDF files. The platform focuses on responsive design, clean user experience, and efficient resume generation.",
    image: aiResumeLogo,
    tags: ["HTML5", "CSS3", "JAVASCRIPT(ES6+)", "React.Js", "Next.Js", "Tailwind CSS",],
    github: "https://github.com/vishalsinghrathod/AI-Resume-Builder",
    webapp: "https://ai-resume-builder-rkr5.vercel.app/",
  },

  {
    id: 3,
    title: "Food Ordering Website",
    description:
      "Developed a modern and responsive web application using React.js and Vite, focusing on fast performance and seamless user experience. Implemented client-side routing with React Router DOM to enable smooth navigation between multiple pages without full page reloads. Built reusable React components and integrated loading indicators to enhance user interaction and improve perceived performance. The application follows modern frontend development practices and is optimized for responsiveness across desktop, tablet, and mobile devices.",
    image: vkitchenLogo,
    tags: [
      "React.js",
      "Vite",
      "JavaScript(ES6 +)",
      "HTML5",
      "CSS3",
      "React Router DOM",
      "React Spinners",
      "ESLint",
      "Git & GitHub"
    ],
    github: "https://github.com/vishalsinghrathod/Food-App",
    webapp: "https://food-app-alpha-fawn.vercel.app/",
  },

  {
    id: 4,
    title: "E-Commerce Website",
    description:
      "Developed a responsive single-page web application using React.js and Vite, focusing on performance, scalability, and user experience. Implemented dynamic client-side routing with React Router DOM to provide seamless navigation between different sections without page reloads. Built reusable and modular React components following modern frontend development practices. Optimized the application for responsiveness across desktop, tablet, and mobile devices while maintaining clean code architecture and efficient rendering.",
    image: vCartLogo,
    tags: [
      "React.js",
      "Vite",
      "JavaScript(ES6 +)",
      "HTML5",
      "CSS3",
      "React Router DOM",
      "React Spinners",
      "ESLint",
      "Git & GitHub"
    ],
    github: "https://github.com/vishalsinghrathod/V-Cart-New",
    webapp: "https://v-cart-new.vercel.app/",
  },

  


];
