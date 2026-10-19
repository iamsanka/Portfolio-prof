"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";
import { FaGithub, FaLinkedin, FaEnvelope, FaAws } from "react-icons/fa";
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiPostgresql, 
  SiPrisma,
  SiMongodb
} from "react-icons/si";
import Button from "./ui/Button";
import { EASE } from "@/lib/animations";
import styles from "./Hero.module.css"; // Import the CSS Module

const Particles = dynamic(() => import("react-tsparticles"), { ssr: false });

const anim = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

export default function Hero() {
  const reduce = useReducedMotion();

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const particleOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: "transparent" },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: 40, density: { enable: true } },
        size: { value: { min: 1, max: 3 } },
        move: { enable: true, speed: 0.4, outModes: "out" as const },
        opacity: { value: { min: 0.1, max: 0.3 } },
        links: {
          enable: true,
          color: "#94A3B8",
          distance: 140,
          opacity: 0.15,
          width: 1,
        },
      },
      interactivity: {
        events: { onHover: { enable: true, mode: "grab" as const } },
        modes: { grab: { distance: 140, links: { opacity: 0.3 } } },
      },
    }),
    []
  );

  return (
    <section id="home" className={styles.section}>
      <div aria-hidden className={styles.gridBg} />

      <Particles
        id="tsparticles"
        init={particlesInit}
        className="absolute inset-0 z-0"
        options={particleOptions}
      />

      <div aria-hidden className={styles.glow} />

      <div className={styles.container}>
        
        {/* Left Column: Photo & Badge */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
          className={styles.photoColumn}
        >
          <div className={styles.photoWrapper}>
            <div aria-hidden className={styles.photoGlow} />
            
            <Image
              src="/my-photo.jpg"
              alt="Sanka De Silva"
              width={380}
              height={380}
              priority
              className={styles.photo}
            />

            <motion.div
              initial={reduce ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5, ease: EASE }}
              className={styles.badge}
            >
              <p className={styles.badgeNumber}>5+</p>
              <p className={styles.badgeText}>Years Exp.</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Text & Actions */}
        <div className={styles.textColumn}>
          
          <motion.div {...(reduce ? {} : anim(0.1))} className={styles.statusBadge}>
            <span className={styles.statusDot}>
              <span className={styles.statusPing}></span>
              <span className={styles.statusInner}></span>
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1 {...(reduce ? {} : anim(0.2))} className={styles.h1}>
            Hello, I&apos;m <br />
            <span className={styles.gradientText}>Sanka De Silva</span>
          </motion.h1>

          <motion.div {...(reduce ? {} : anim(0.3))}>
            <p className={styles.subtitleMain}>
              Full Stack Developer & Cyber Security Engineer
            </p>
            <p className={styles.subtitleSub}>
              <span className={styles.accentDot} />
              Exploring Quantum Computing & Artificial Intelligence
            </p>
          </motion.div>

          <motion.p {...(reduce ? {} : anim(0.4))} className={styles.description}>
            I architect secure, high performance web applications and scalable backend systems. 
            From pixel perfect React frontends to robust cloud infrastructure, I bridge the gap 
            between elegant user experiences and enterprise grade security.
          </motion.p>

          <motion.div {...(reduce ? {} : anim(0.5))} className={styles.techStackContainer}>
            <p className={styles.techStackLabel}>Core Technologies</p>
            <div className={styles.techIcons}>
              <SiReact size={26} title="React" />
              <SiNextdotjs size={26} title="Next.js" />
              <SiTypescript size={26} title="TypeScript" />
              <SiTailwindcss size={26} title="Tailwind CSS" />
              <SiNodedotjs size={26} title="Node.js" />
              <SiPrisma size={26} title="Prisma" />
              <SiPostgresql size={26} title="PostgreSQL" />
              <SiMongodb size={26} title="MongoDB" />
              <FaAws size={26} title="AWS" />
            </div>
          </motion.div>

          <motion.div {...(reduce ? {} : anim(0.6))} className={styles.actionsRow}>
            <Button as="a" href="#projects">
              View Projects →
            </Button>

            <div className={styles.socials}>
              <a href="https://github.com/iamsanka" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="GitHub">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/sand0504/" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </a>
              <a href="mailto:iamsankadesilva@gmail.com" className={styles.socialBtn} aria-label="Email">
                <FaEnvelope size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className={styles.scrollIndicator}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.a>
    </section>
  );
}