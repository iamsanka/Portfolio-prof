"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";
import Reveal from "./Reveal";
import styles from "./Certifications.module.css";

const certs = [
  // --- EXISTING CERTS ---
  {
    title: "AWS Educate Introduction to Cloud 101",
    issuer: "Amazon Web Services",
    logo: "/cert-logos/aws.png",
    link: "https://www.credly.com/badges/4221b52c-3d12-4d0c-9a37-f1f804a37a28/linked_in?t=s3uk2y",
  },
  {
    title: "AWS Educate Getting Started with Storage",
    issuer: "Amazon Web Services",
    logo: "/cert-logos/aws.png",
    link: "https://www.credly.com/badges/f2990424-2fbf-46af-b425-16c71b6ef1b4/linked_in?t=s3ujz7",
  },
  {
    title: "Describe Azure identity, access, and security",
    issuer: "Microsoft",
    logo: "/cert-logos/azure.png",
    link: "https://learn.microsoft.com/en-us/users/andrahennadisanka-6558/achievements/9napnk2u",
  },
  {
    title: "Describe Azure storage services",
    issuer: "Microsoft",
    logo: "/cert-logos/azure.png",
    link: "https://learn.microsoft.com/api/achievements/share/en-us/AndraHennadiSANKA-6558/PT6NT3G4?sharingId=8B8820EF8B33E108",
  },
  {
    title: "Describe Azure compute and networking services",
    issuer: "Microsoft",
    logo: "/cert-logos/azure.png",
    link: "https://learn.microsoft.com/api/achievements/share/en-us/AndraHennadiSANKA-6558/N7QTRR7F?sharingId=8B8820EF8B33E108",
  },
  {
    title: "Describe the core architectural components of Azure",
    issuer: "Microsoft",
    logo: "/cert-logos/azure.png",
    link: "https://learn.microsoft.com/api/achievements/share/en-us/AndraHennadiSANKA-6558/UF7PCQE3?sharingId=8B8820EF8B33E108",
  },
  
  // --- PREVIOUSLY ADDED (AI & SECURITY) ---
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    logo: "/cert-logos/google.png", 
    link: "#", 
  },
  {
    title: "IBM Quantum Computing Essentials",
    issuer: "IBM",
    logo: "/cert-logos/ibm.png", 
    link: "#",
  },
  {
    title: "DeepLearning.AI TensorFlow Developer",
    issuer: "DeepLearning.AI",
    logo: "/cert-logos/ai.png", 
    link: "#",
  },
  {
    title: "Meta Front-End Developer Professional",
    issuer: "Meta",
    logo: "/cert-logos/meta.png",
    link: "#",
  },
  {
    title: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    logo: "/cert-logos/azure.png",
    link: "#",
  },
  {
    title: "NVIDIA Deep Learning Institute Certificate",
    issuer: "NVIDIA",
    logo: "/cert-logos/nvidia.png",
    link: "#",
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className={styles.section}>
      
      <Reveal>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Certifications
            <span className={styles.titleUnderline} />
          </h2>
        </div>
      </Reveal>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className={styles.grid}
      >
        {certs.map((cert, index) => (
          <motion.a
            key={index}
            href={cert.link !== "#" ? cert.link : undefined}
            target="_blank"
            rel="noopener noreferrer"
            variants={fadeUp}
            className={styles.card}
            style={cert.link === "#" ? { cursor: "default" } : {}}
          >
            <div className={styles.logoWrapper}>
              <Image
                src={cert.logo}
                alt={`${cert.issuer} logo`}
                width={64}
                height={64}
                className={styles.logo}
              />
            </div>
            <h3 className={styles.certTitle}>{cert.title}</h3>
            <p className={styles.issuer}>{cert.issuer}</p>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}