"use client";

import ProjectShowcase from "@/components/ProjectShowcase";

import PortfolioEffects from "@/components/PortfolioEffects";

import {
  ProfilePortrait,
  SocialLinks,
  TechnologyShowcase,
  ContactDetails,
} from "@/components/ProfileExtras";

import { FaGithub as Github } from "react-icons/fa";

import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,

  Code2,
  Database,
  Layers3,
  GraduationCap,
  Menu,
  X,
  Terminal,
  Server,
} from "lucide-react";

import {
  profile,
  projects,
  skillGroups,
} from "@/lib/portfolio";

const HeroScene = dynamic(
  () => import("@/components/HeroScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <div className="h-32 w-32 animate-pulse rounded-full bg-violet-500/20" />
      </div>
    ),
  }
);

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];



const skillIcons = [
  Code2,
  Server,
  Database,
  Terminal,
];

function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <PortfolioEffects />
        {/* NAVBAR */}

        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#060711]/85 backdrop-blur-xl">
          <nav
            aria-label="Main navigation"
            className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-6"
          >
            <a
              href="#home"
              className="flex items-center gap-3 text-xl font-black"
            >
              <span className="rounded-xl bg-violet-600/20 p-2 text-violet-400">
                <Code2 size={23} />
              </span>
              SATYAM<span className="text-violet-400">.DEV</span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {navigation.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm text-slate-300 transition hover:text-violet-400"
                >
                  {label}
                </a>
              ))}
            </div>

            <a
              href="#contact"
              className="primary-button hidden md:inline-flex"
            >
              Hire Me <ArrowUpRight size={17} />
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg p-2 md:hidden"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </nav>

          {menuOpen && (
            <div
              id="mobile-navigation"
              className="space-y-2 border-t border-white/10 bg-[#0b0c17] p-5 md:hidden"
            >
              {navigation.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg p-3 text-slate-300 hover:bg-violet-500/10"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </header>

        {/* HERO */}

        <section
          id="home"
          className="grid-bg relative flex min-h-screen items-center overflow-hidden pt-24"
        >
          <div className="pointer-events-none absolute right-0 top-20 h-[450px] w-[450px] rounded-full bg-violet-700/15 blur-[130px]" />

          <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-5 px-6 py-14 lg:grid-cols-2">

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="glass mb-7 inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs text-green-300">
                <span className="status-dot" />
                Available for opportunities
              </div>

              <p className="mb-4 text-lg text-slate-400">
                Hello, I am
              </p>

              <h1 className="text-5xl font-black leading-[1.06] tracking-tight sm:text-7xl">
                Satyam
                <br />
                <span className="gradient-text">
                  Vishwakarma
                </span>
              </h1>

              <h2 className="mt-6 text-xl font-semibold text-slate-200 sm:text-3xl">
                Full Stack Developer
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                I build modern web applications, reliable
                backend systems and engaging digital experiences
                using full stack technologies.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#projects" className="primary-button">
                  Explore Projects
                  <ArrowRight size={18} />
                </a>
                <a
                  href="/resume.pdf"
                  download="Satyam_Vishwakarma_Resume.pdf"
                  className="secondary-button"
                >
                  <ArrowDown size={19} />
                  Download Resume
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button"
                >
                  <Github size={20} />
                  GitHub
                </a>
              </div>

              <div className="mt-5">
                <SocialLinks compact />
              </div>

              <div className="mt-6 grid max-w-lg grid-cols-3 gap-3">
                {[
                  ["4", "Live Projects"],
                  ["B.Sc.", "IT Graduate"],
                  ["Full Stack", "Development"],
                ].map(([value, label]) => (
                  <div key={label} className="border-l border-violet-500/40 pl-3">
                    <p className="text-lg font-bold text-violet-300 sm:text-2xl">
                      {value}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="relative h-[330px] sm:h-[480px] lg:h-[570px]">
              <div className="pointer-events-none absolute inset-10 rounded-full bg-violet-600/10 blur-[90px]" />
              <div className="relative h-full" aria-hidden="true">
                <HeroScene />
              </div>
              <p className="absolute inset-x-0 bottom-2 text-center text-xs tracking-widest text-slate-500">
                INTERACTIVE 3D EXPERIENCE
              </p>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-violet-400 lg:block"
          >
            <ArrowDown size={22} />
          </a>
        </section>

        {/* ABOUT */}

        <section id="about" className="section-container">
          <Reveal>
            <p className="section-label">01 / About Me</p>
            <h2 className="section-title">
              Passionate about
              <br />
              <span className="gradient-text">
                building digital solutions.
              </span>
            </h2>
          </Reveal>

          <ProfilePortrait />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="glass h-full rounded-3xl p-8">
                <Code2 size={36} className="mb-6 text-violet-400" />

                <h3 className="text-2xl font-bold">
                  Who I Am
                </h3>

                <p className="mt-5 leading-8 text-slate-400">
                  I am an Information Technology graduate
                  and aspiring Full Stack Developer with
                  hands-on experience building and deploying
                  complete web applications.
                </p>

                <p className="mt-4 leading-8 text-slate-400">
                  My projects cover e-commerce, inventory
                  management, real-time communication and
                  recruitment systems. I enjoy solving problems
                  and continuously learning modern technologies.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass h-full rounded-3xl p-8">
                <GraduationCap
                  size={36}
                  className="mb-6 text-cyan-400"
                />

                <h3 className="text-2xl font-bold">
                  Education
                </h3>

                <p className="mt-5 text-xl font-semibold text-violet-300">
                  B.Sc. Information Technology
                </p>

                <p className="mt-3 leading-7 text-slate-400">
                  Academic foundation in programming,
                  databases, software development and
                  information technology.
                </p>

                <div className="mt-8 rounded-xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm text-slate-400">
                    Career Focus
                  </p>
                  <p className="mt-2 font-semibold">
                    Full Stack Software Development
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SKILLS */}

        <section
          id="skills"
          className="border-y border-white/5 bg-white/[0.015]"
        >
          <div className="section-container">
            <Reveal>
              <p className="section-label">
                02 / Technical Skills
              </p>

              <h2 className="section-title">
                My <span className="gradient-text">Tech Stack</span>
              </h2>

              <p className="mt-5 text-slate-400">
                Technologies and tools I use to build full stack applications.
              </p>
            </Reveal>

            <TechnologyShowcase />

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[index];

                return (
                  <Reveal key={group.title} delay={index * 0.06}>
                    <div className="glass h-full rounded-3xl p-7">
                      <div className="mb-6 flex items-center gap-4">
                        <span className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                          <Icon size={26} />
                        </span>
                        <h3 className="text-xl font-bold">
                          {group.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="skill-card rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <ProjectShowcase />

        {/* CONTACT */}

        <section id="contact" className="section-container">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-[32px] px-6 py-16 text-center sm:p-20">
              <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/15 blur-[100px]" />

              <div className="relative">
                <p className="section-label">04 / Contact</p>

                <h2 className="section-title">
                  Let&apos;s build something
                  <br />
                  <span className="gradient-text">
                    amazing together.
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
                  I am open to entry-level full stack developer
                  opportunities and software development projects.
                  Explore my work or connect with me through email and LinkedIn.
                </p>

                <ContactDetails />

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-button"
                  >
                    <Github size={20} />
                    GitHub Profile
                    <ArrowUpRight size={17} />
                  </a>

                  <a href="#projects" className="secondary-button">
                    <Layers3 size={20} />
                    View Projects
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FOOTER */}

        <footer className="border-t border-white/10 px-6 py-9">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-5">
            <div>
              <p className="font-bold">
                SATYAM<span className="text-violet-400">.DEV</span>
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Copyright 2026 Satyam Vishwakarma
              </p>
            </div>

            <p className="text-sm text-slate-500">
              Built with Next.js, TypeScript and Three.js
            </p>

            <a
              href={profile.github}
              aria-label="GitHub profile"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-xl p-3 text-slate-300"
            >
              <Github size={21} />
            </a>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}