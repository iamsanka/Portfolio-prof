"use client";

import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { fadeUp, stagger } from "@/lib/animations";
import Reveal from "./Reveal";
import styles from "./Projects.module.css";

// 8 Projects tailored to your profile
const projects = [
  {
    title: "Ceylon Safiiri",
    category: "E-Commerce",
    description:
      "A premium multi vendor e-commerce platform for authentic Sri Lankan gemstones. Features a complex role based admin backend, automated OTP email verification, a supplier portal, and highly secure Stripe checkout flows.",
    link: "https://www.ceylonsafiiri.fi",
  },
  {
    title: "Taprobane Ticketing",
    category: "Event Management",
    description:
      "A high concurrency ticketing system for live events. Includes interactive seat selection with atomic locking to prevent double booking, HMAC signed QR validation, and flexible multi currency payment processing.",
    link: "https://taprobaneticket.vercel.app/",
  },
  {
    title: "WrapMaster",
    category: "Restaurant Systems",
    description:
      "A real time restaurant point of sale and order management system. Streamlines kitchen workflows, tracks live customer orders, and manages inventory with a highly responsive, mobile first interface.",
    link: "#",
  },
  {
    title: "Taprobane Entertainment",
    category: "Brand Showcase",
    description:
      "A cinematic, highly interactive brand website for a premium live event organizer. Built with immersive animations, smooth scroll-triggered transitions, and optimized media delivery for global audiences.",
    link: "https://taprobane.fi",
  },
  {
    title: "QuantumShield Simulator",
    category: "Quantum & Security",
    description:
      "A research driven application visualizing post quantum cryptography algorithms. Simulates how traditional encryption methods fail against quantum attacks, demonstrating the need for next gen security.",
    link: "#",
  },
  {
    title: "FinSentry AI",
    category: "Artificial Intelligence",
    description:
      "An AI powered anomaly detection dashboard for banking transactions. Leverages machine learning to identify fraudulent spending patterns in real time, reducing false positives and securing user assets.",
    link: "#",
  },
  {
    title: "Mahagedara",
    category: "Web Platform",
    description:
      "A modern, mobile responsive catering and booking platform. Features an interactive menu with ingredient modals, an event gallery, and a seamless contact system to bring authentic cuisine to Finland.",
    link: "https://mahagedara.fi/",
  },
  {
    title: "Neuro-LMS",
    category: "EdTech & AI",
    description:
      "An intelligent learning management system that uses AI to adapt course difficulty based on student performance metrics. Features real time progress tracking and automated content recommendations.",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      
      <Reveal>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Featured Projects
            <span className={styles.titleUnderline} />
          </h2>
          <p className={styles.subtitle}>
            A selection of production grade platforms, secure systems, and experimental technologies I have architected.
          </p>
        </div>
      </Reveal>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className={styles.grid}
      >
        {projects.map((project) => (
          <motion.article
            key={project.title}
            variants={fadeUp}
            className={styles.card}
          >
            <span className={styles.category}>{project.category}</span>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <p className={styles.projectDescription}>{project.description}</p>
            
            <div className={styles.cardFooter}>
              {project.link !== "#" ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.viewLink}
                >
                  View Live Project
                  <FaArrowRight className={styles.arrowIcon} size={14} />
                </a>
              ) : (
                <span className={styles.viewLink} style={{ opacity: 0.6, cursor: "default" }}>
                  Private Project
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}