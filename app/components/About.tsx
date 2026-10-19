"use client";

import { motion } from "framer-motion";
import { 
  FaServer, FaCloud, FaShieldAlt, FaAws, FaBrain, FaAtom 
} from "react-icons/fa";
import {
  SiJavascript, SiPostgresql, SiMongodb, SiNextdotjs, SiReact, 
  SiTypescript, SiPrisma, SiTailwindcss
} from "react-icons/si";
import { fadeUp, stagger } from "@/lib/animations";
import Reveal from "./Reveal";
import styles from "./About.module.css";

const skills = [
  { icon: SiJavascript, label: "JavaScript" },
  { icon: SiTypescript, label: "TypeScript" },
  { icon: SiReact, label: "React" },
  { icon: SiNextdotjs, label: "Next.js" },
  { icon: SiTailwindcss, label: "Tailwind" },
  { icon: SiPrisma, label: "Prisma" },
  { icon: SiPostgresql, label: "PostgreSQL" },
  { icon: SiMongodb, label: "MongoDB" },
  { icon: FaServer, label: "Backend" },
  { icon: FaAws, label: "AWS Cloud" },
  { icon: FaShieldAlt, label: "Cyber Security" },
  { icon: FaBrain, label: "AI / Machine Learning" },
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        
        {/* Left Column: Title & Bio */}
        <div className={styles.leftCol}>
          <Reveal>
            <h2 className={styles.title}>
              About Me
              <span className={styles.titleUnderline} />
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className={styles.bioText}>
              <p>
                I am a <span className={styles.highlight}>Full Stack Developer</span> and{" "}
                <span className={styles.highlight}>Cyber Security Engineer</span> with over five years of experience building production grade systems across banking, fintech, and modern web platforms.
              </p>
              <p>
                I specialize in architecting secure, scalable applications using React, Next.js, Node.js, Prisma, and PostgreSQL. I enjoy solving complex problems and ensuring that every layer of the stack from the database to the UI is optimized for both performance and security.
              </p>
              <p>
                Beyond web development, I am deeply passionate about the future of technology. I am actively exploring{" "}
                <span className={styles.accentText}>Quantum Computing</span> and{" "}
                <span className={styles.accentText}>Artificial Intelligence</span>, looking for ways to integrate these emerging paradigms into secure, next generation digital systems.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Skills Grid */}
        <div className={styles.rightCol}>
          <Reveal delay={0.2}>
            <h3 className={styles.skillsLabel}>My Expertise</h3>
          </Reveal>
          
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className={styles.skillsGrid}
          >
            {skills.map(({ icon: Icon, label }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className={styles.skillCard}
              >
                <div className={styles.skillIconWrapper}>
                  <Icon size={24} />
                </div>
                <p className={styles.skillLabel}>{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}