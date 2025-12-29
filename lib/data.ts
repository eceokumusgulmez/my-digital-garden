import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import ilgilisineImg from "@/public/ilgilisine.svg";
import hotelneredeImg from "@/public/hotelnerede.jpg";
import hotelneredeappImg from "@/public/hotelnerede_app.svg";
import myPortfolio from "@/public/my_portfolio.png";
import imageGoogle from "@/public/google.svg";
import sncasansor from "@/public/sncasansor.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  // {
  //   name: "Contact",
  //   hash: "#contact",
  // },
] as const;

export const experiencesData = [
  {
    title: "Süleyman Demirel University",
    location: "Isparta/Türkiye",
    description:
      "I graduated from Süleyman Demirel University as a computer engineer in 2019.",
    icon: React.createElement(LuGraduationCap),
    date: "2019",
  },
  {
    title: "Intern Engineer",
    location: "Ankara/ Türkiye",
    description:
      "As a computer engineer, I did an internship at a company called Icm Yazılım",
    icon: React.createElement(CgWorkAlt),
    date: "2019",
  },
  {
    title: "Bootcamp-İşkur",
    location: "Ankara/ Türkiye",
    description:
      "I attended a 6-month fullstack software course. Built full-stack projects using C#, .NET, and SQL Server",
    icon: React.createElement(LuGraduationCap),
    date: "2019-2020",
  },
  {
    title: "Fullstack Engineer - Fernus",
    location: "Ankara/ Türkiye",
    description:
      "I utilized PHP to develop features, optimize system performance, and resolve technical issues through effective bug fixing. ",
    icon: React.createElement(CgWorkAlt),
    date: "2020-2021",
  },
  {
    title: "Fullstack Engineer- Bitsody",
    location: "Ankara/ Türkiye",
    description:
      "Developed and maintained cross-platform web and mobile applications using React and React Native.",
    icon: React.createElement(CgWorkAlt),
    date: "2021-2022",
  },
  {
    title: "Freelancer",
    location: "Ankara/ Türkiye",
    description:
      "I develop and deliver custom web and mobile applications for diverse clients. Key projects include building the Snc Asansör corporate site, the İlgilisine mobile app, and the Hotel Nerede platform.",
    icon: React.createElement(CgWorkAlt),
    date: "2022-continue",
  },
] as const;

export const projectsData = [
  {
    title: "Snc Asansör",
    description:
      "I built and customized the Snc Elevator corporate website from scratch using WordPress, successfully managing the full deployment process and ensuring a professional online presence for the brand.",
    tags: ["WordPress"],
    imageUrl: sncasansor,
    linkImage: "",
    link: "https://www.sncasansor.com/",
  },
  {
    title: "My Portfolio",
    description:
      "I coded this website using Nextjs, tailwind css , framer",
    tags: ["React", "Next.js", "Tailwind", "Framer"],
    imageUrl: myPortfolio,
    linkImage: "",
    link: "",
  },
  {
    title: "İlgilisine Application",
    description:
      "Developed the entire mobile frontend from scratch using React Native and built a comprehensive admin panel with Next.js. The application is successfully launched and available for download on Google Play.",
    tags: ["React Native", "Expo", "MongoDB"],
    imageUrl: ilgilisineImg,
    linkImage: imageGoogle,
    link: "https://play.google.com/store/apps/details?id=com.eceokumus.ilgilisine",
  },
  {
    title: "Hotel Nerede",
    description:
      "Built a comprehensive frontend and administrative panel for a hotel booking platform (hotelnerede.com) utilizing JavaScript, Ajax, and Bootstrap. Successfully delivered the project as a freelancer, meeting all technical specifications.",
    tags: ["Javascript", "Bootstrapp", "Html", "Css"],
    imageUrl: hotelneredeImg,
    linkImage: "",
    link: "",
  },
  {
    title: "Hotel Nerede Application",
    description:
      "As a freelancer, I make all the frontend developments and admin panel of hotelnerede.com using JS, Ajax, html css, bootstrapp technologies.",
    tags: ["React Native", "Expo",],
    imageUrl: hotelneredeappImg,
    linkImage: "",
    link: "",
  },
  
] as const;

export const skillsData = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "C#",
  "Tailwind",
  "MongoDB",
  "Python",
  "HTML",
  "CSS",
  "Bootstrap",
  "Node.js",

] as const;
