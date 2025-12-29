"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>      
      
      <p className="mb-3 leading-relaxed">
        After graduating with a degree in <span className="font-medium">Computer Engineering</span>, 
        I dedicated myself to building seamless user experiences. <span className="italic">My favorite part of programming</span> is 
        the problem-solving aspect; I <span className="underline">love</span> the 
        feeling of finally finding a solution to a complex challenge. My core stack includes{" "}
        <span className="font-medium">
          React, React Native (Expo), Next.js, Node.js, and MongoDB
        </span>. 
        I am currently looking for a <span className="font-medium">full-time position</span> as 
        a software developer to create impactful digital products.
      </p>

      <p className="leading-relaxed">
        <span className="italic">When I'm not coding</span>, I'm usually exploring new worlds through 
        <span className="font-medium"> cinema</span> or traveling to discover new places and cultures. 
        I'm a lifelong learner who deeply enjoys <span className="font-medium">exploring new technologies</span> 
        and keeping my curiosity alive. For me, every new hobby is a different way to 
        <span className="italic"> stay creative</span>.
      </p>
    </motion.section>
  );
}
