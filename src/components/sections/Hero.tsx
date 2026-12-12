"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/YOUR_USERNAME",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/YOUR_USERNAME",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-background"
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="grid-overlay pointer-events-none absolute inset-0 opacity-30"
      />

      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[350px] w-[350px] rounded-full bg-primary/10 blur-[120px] sm:h-[500px] sm:w-[500px] sm:blur-[150px]"
      />

      <div className="site-container relative z-10 flex min-h-screen flex-col justify-center px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-32 lg:px-10 lg:pt-20 lg:pb-0 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 xl:gap-12">
          {/* LEFT: INTRODUCTION */}
          <div className="relative z-20 w-full">
            {/* Professional label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 flex items-center gap-3 sm:mb-8"
            >
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40" />
                <span className="relative h-3 w-3 rounded-full bg-primary" />
              </span>

              <span className="text-[10px] font-medium tracking-[0.15em] text-muted sm:text-xs sm:tracking-[0.2em] md:text-sm">
                SOFTWARE DEVELOPER · UI/UX DESIGNER
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 45,
                filter: "blur(12px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[clamp(2.8rem,8vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[clamp(3.2rem,4.5vw,5.3rem)] xl:text-[clamp(3.8rem,4.8vw,5.8rem)]"
            >
              Building
              <br />
              <span className="text-outline">ideas into</span>
              <br />
              <span className="text-primary">digital reality.</span>
            </motion.h1>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 max-w-xl text-sm leading-7 text-muted sm:mt-8 sm:text-base sm:leading-8 lg:text-[15px] xl:text-lg"
            >
              I&apos;m Sanjaya Dewinda — a software developer and UI/UX designer
              passionate about transforming creative ideas into meaningful
              digital experiences through technology and design.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4"
            >
              <Link
                href="#projects"
                className="group flex items-center gap-3 rounded-full bg-primary px-5 py-3.5 text-xs font-semibold text-[#0b0d0c] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02] sm:gap-4 sm:px-7 sm:py-4 sm:text-sm"
              >
                Explore my work
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="#contact"
                className="flex items-center gap-3 rounded-full border border-white/20 px-5 py-3.5 text-xs font-medium transition-colors duration-300 hover:border-primary hover:text-primary sm:px-7 sm:py-4 sm:text-sm"
              >
                Let&apos;s connect
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-10 sm:gap-6"
            >
              <span className="text-[10px] tracking-widest text-muted sm:text-xs">
                FIND ME ON
              </span>

              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-foreground/70 transition-colors hover:text-primary sm:text-sm"
                >
                  {social.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: PERSONAL PORTRAIT */}
          <motion.div
            initial={{
              opacity: 0,
              x: 50,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.2,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[360px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-none"
          >
            <div className="relative h-[380px] w-full sm:h-[480px] md:h-[560px] lg:h-[calc(100svh-5rem)] xl:h-[calc(100svh-5rem)]">
              {/* Atmospheric glow */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[10%] top-[15%] h-[65%] rounded-full bg-primary/10 blur-[70px] sm:blur-[100px]"
              />

              {/* Decorative circular outline */}
              <div
                aria-hidden="true"
                className="absolute right-[5%] top-[12%] aspect-square w-[85%] rounded-full border border-primary/20"
              />

              <div
                aria-hidden="true"
                className="absolute right-[12%] top-[19%] aspect-square w-[71%] rounded-full border border-white/10"
              />

              {/* Portrait */}
              <div className="absolute inset-0 flex items-end justify-center">
                <Image
                  src="/images/profile.png"
                  alt="Sanjaya Dewinda - Software Developer and UI/UX Designer"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="z-10 object-contain object-bottom"
                />
              </div>

              {/* Floating creative label */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-0 top-[28%] z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-[#151915]/90 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-3"
              >
                <Sparkles
                  size={18}
                  className="shrink-0 text-primary sm:size-5"
                />

                <div>
                  <p className="text-[10px] font-semibold sm:text-xs">
                    Creative Mind
                  </p>
                  <p className="text-[9px] text-muted sm:text-[10px]">
                    Design with purpose
                  </p>
                </div>
              </motion.div>

              {/* Floating technology label */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-[20%] right-0 z-20 rounded-xl border border-white/10 bg-[#151915]/90 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:px-5 sm:py-3"
              >
                <p className="text-[10px] font-semibold sm:text-xs">
                  SANJAYA DEWINDA
                </p>

                <p className="mt-1 text-[9px] tracking-widest text-primary sm:text-[10px]">
                  DEVELOPER · DESIGNER
                </p>
              </motion.div>

              {/* Decorative sparkle */}
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute right-[12%] top-[10%] z-20 text-primary"
              >
                <Sparkles size={24} className="sm:size-7" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mt-6 flex items-center gap-3 text-[10px] tracking-widest text-muted sm:mt-8 sm:text-xs lg:absolute lg:bottom-6 lg:left-10 lg:mt-0 xl:left-12"
        >
          <ArrowDown size={16} className="text-primary" />
          SCROLL TO EXPLORE
        </motion.div>
      </div>
    </section>
  );
}
