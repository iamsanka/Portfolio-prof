"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";

const socials = [
  { href: "https://github.com/iamsanka", icon: FaGithub, label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/sand0504/",
    icon: FaLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=iamsankadesilva@gmail.com",
    icon: FaEnvelope,
    label: "Email",
  },
  {
    href: "https://www.instagram.com/capturedbysan_d",
    icon: FaInstagram,
    label: "Instagram",
  },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative mt-24 border-t border-gray-200 dark:border-gray-800 bg-secondary py-12"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex justify-center gap-4 mb-6">
          {socials.map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 dark:border-gray-700 text-textMain hover:text-accent hover:border-accent/50 transition-colors"
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>
        <p className="text-sm text-textSub">
          © {new Date().getFullYear()} SanD - All rights reserved
        </p>
      </div>

      {/* Back to top */}
      <motion.a
        href="#home"
        aria-label="Back to top"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="absolute right-6 -top-6 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg"
      >
        <FaArrowUp size={16} />
      </motion.a>
    </footer>
  );
}