"use client";

import { motion } from "motion/react";
import Link from "next/link";

const highlights = [
  {
    number: "01",
    title: "Development",
    description:
      "Building modern web applications with a focus on functionality, performance and maintainable code.",
    tags: ["Frontend", "Full Stack", "Web Development"],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "Creating intuitive digital experiences by combining thoughtful user experience with clean visual design.",
    tags: ["User Experience", "Interface Design", "Figma"],
  },
  {
    number: "03",
    title: "Creative Technology",
    description:
      "Exploring the intersection of technology, creativity and multimedia to bring new ideas to life.",
    tags: ["Multimedia", "Creative Thinking", "Innovation"],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-background"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/[0.05] blur-[120px]"
      />

      <div className="site-container section-padding relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-xs font-medium tracking-[0.2em] text-muted">
                GET TO KNOW ME
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Beyond the
              <br />
              <span className="text-primary">Code & Design.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-muted">
            A little introduction to the person behind the pixels, ideas and
            lines of code.
          </p>
        </motion.div>

        {/* Introduction */}
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-6 block text-sm font-medium text-primary">
              Hello, I&apos;m Sanjaya.
            </span>

            <p className="text-xl leading-[1.7] tracking-[-0.02em] text-foreground sm:text-2xl">
              I&apos;m an Information Technology undergraduate and aspiring{" "}
              <span className="text-primary">Software Developer</span> with a
              passion for creating meaningful digital experiences.
            </p>

            <p className="mt-6 text-base leading-8 text-muted">
              My interests lie in both software development and UI/UX design. I
              enjoy transforming ideas into practical applications, designing
              intuitive interfaces and exploring technologies that solve
              real-world problems.
            </p>

            <p className="mt-5 text-base leading-8 text-muted">
              I believe great digital products are built through the combination
              of thoughtful design, technical knowledge and continuous learning.
              I&apos;m always looking for opportunities to improve my skills and
              create something valuable.
            </p>

            <Link
              href="#projects"
              className="group mt-9 inline-flex items-center gap-3 border-b border-primary/40 pb-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Discover my work
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </motion.div>

          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative rounded-2xl border border-white/10 bg-surface p-7 sm:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium tracking-[0.18em] text-muted">
                EDUCATION
              </span>

              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-medium tracking-wider text-primary">
                UNDERGRADUATE
              </span>
            </div>

            <div className="my-9">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
                ✳
              </div>

              <h3 className="text-xl font-semibold leading-snug sm:text-2xl">
                BSc (Hons) in
                <br />
                Information Technology
              </h3>

              <p className="mt-4 text-sm leading-6 text-muted">
                Faculty of Technology
                <br />
                University of Sri Jayewardenepura
              </p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <span className="text-xs tracking-widest text-muted">
                SPECIALIZATION
              </span>

              <p className="mt-2 text-base font-medium text-primary">
                Multimedia Technology
              </p>
            </div>

            {/* Decorative number */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-7 text-7xl font-bold tracking-tighter text-white/[0.025]"
            >
              SD.
            </span>
          </motion.div>
        </div>

        {/* Areas of interest */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-9 flex items-center justify-between"
          >
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              What drives me<span className="text-primary">.</span>
            </h3>

            <span className="hidden text-xs tracking-widest text-muted sm:block">
              MY CREATIVE INTERESTS
            </span>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group rounded-2xl border border-white/10 bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-surface-elevated sm:p-8"
              >
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-sm font-medium text-primary">
                    / {item.number}
                  </span>

                  <span className="text-xl text-muted transition-colors duration-300 group-hover:text-primary">
                    ↗
                  </span>
                </div>

                <h4 className="text-xl font-semibold">{item.title}</h4>

                <p className="mt-4 min-h-20 text-sm leading-7 text-muted">
                  {item.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] tracking-wide text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
