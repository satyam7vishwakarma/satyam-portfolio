"use client";

import { useState, type PointerEvent } from "react";
import Image from "next/image";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  Globe,
  Code2,
  Layers3,
  CheckCircle2,
  Maximize2,
  X,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "Online Bookstore",
    category: "E-Commerce Platform",
    color: "#38bdf8",
    image: "/projects/bookstore-homepage.jpg",
    preview: "Storefront",
    description:
      "A full-stack e-commerce platform for discovering books, managing shopping carts and processing customer orders.",
    features: [
      "Authentication and OTP verification",
      "Shopping cart and order management",
      "Admin product management",
      "Responsive storefront and location services",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "EJS",
      "JavaScript",
    ],
    live: "https://online-bookstore-h4v8.onrender.com/",
    github: "https://github.com/satyam7vishwakarma/online-bookstore",
  },
  {
    number: "02",
    title: "StockFlow Pro",
    category: "Inventory Management",
    color: "#60a5fa",
    image: "/projects/stockflow-login.jpg",
    preview: "Authentication",
    description:
      "A modern business management platform designed for inventory tracking, billing and operational insights.",
    features: [
      "Inventory and product management",
      "Billing and stock monitoring",
      "Role-based access control",
      "Business analytics dashboard",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    live: "https://stock-flow-pro-eight.vercel.app/",
    github: "https://github.com/satyam7vishwakarma/StockFlow-Pro",
  },
  {
    number: "03",
    title: "ConnectHub Pro",
    category: "Real-Time Communication",
    color: "#a78bfa",
    image: "/projects/connecthub-preview.jpg",
    preview: "Communication Preview",
    description:
      "A real-time communication and collaboration platform with secure messaging and modern conversation management.",
    features: [
      "Instant messaging with Socket.IO",
      "Private and group conversations",
      "Secure file sharing",
      "Online presence and notifications",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Socket.IO",
      "MongoDB",
      "Supabase",
    ],
    live: "https://connect-hub-pro.vercel.app/",
    github: "https://github.com/satyam7vishwakarma/ConnectHub-Pro",
  },
  {
    number: "04",
    title: "HireFlow Pro",
    category: "Recruitment Platform",
    color: "#34d399",
    image: "/projects/hireflow-preview.jpg",
    preview: "Recruitment Homepage",
    description:
      "A full-stack recruitment and applicant tracking platform connecting candidates, recruiters and administrators.",
    features: [
      "Candidate and recruiter workspaces",
      "Job and application management",
      "Recruitment pipeline and interviews",
      "Resume matching and secure storage",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Supabase",
    ],
    live: "https://hire-flow-pro-chi.vercel.app/",
    github: "https://github.com/satyam7vishwakarma/HireFlow-Pro",
  },
];

type Project = (typeof projects)[number];

function ProjectCard({
  project,
  index,
  onPreview,
}: {
  project: Project;
  index: number;
  onPreview: () => void;
}) {
  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [6, -6]),
    { stiffness: 160, damping: 22 }
  );

  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-6, 6]),
    { stiffness: 160, damping: 22 }
  );

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-full"
      style={{ perspective: 1200 }}
    >
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
        }}
        className="glass group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 transition-shadow duration-300 hover:shadow-[0_20px_70px_rgba(124,58,237,0.14)]"
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-[#10121d] px-5 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>

          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
            {project.preview}
          </span>
        </div>

        <button
          type="button"
          onClick={onPreview}
          aria-label={`Expand ${project.title} screenshot`}
          className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#090b16]"
        >
          <Image
            src={project.image}
            alt={`${project.title} live website screenshot`}
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-emerald-400/20 bg-black/80 px-3 py-2 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            LIVE
          </span>

          <span className="absolute bottom-4 right-4 rounded-xl border border-white/20 bg-black/70 p-3 text-white">
            <Maximize2 size={18} />
          </span>
        </button>

        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span
              style={{ color: project.color }}
              className="text-xs font-bold uppercase tracking-widest"
            >
              {project.category}
            </span>

            <span className="font-mono text-sm text-slate-500">
              /{project.number}
            </span>
          </div>

          <h3 className="mt-4 text-3xl font-bold tracking-tight text-white">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-7 text-slate-400">
            {project.description}
          </p>

          <div className="my-6 space-y-3">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 text-sm text-slate-300"
              >
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0"
                  style={{ color: project.color }}
                />
                {feature}
              </div>
            ))}
          </div>

          <div className="mb-7 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3 border-t border-white/10 pt-6">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
            >
              <Globe size={17} />
              Live Demo
              <ArrowUpRight size={15} />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              <FaGithub size={18} />
              Source Code
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectShowcase() {
  const [preview, setPreview] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-container">
      <p className="section-label">03 / Selected Work</p>

      <h2 className="section-title">
        Featured <span className="gradient-text">Projects</span>
      </h2>

      <p className="mt-5 max-w-2xl leading-7 text-slate-400">
        From concept to cloud deployment. Explore four full-stack
        applications built to solve real-world problems.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {[
          { icon: Globe, label: "4 Live Projects" },
          { icon: Code2, label: "Full Stack Development" },
          { icon: Layers3, label: "Modern Architecture" },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300"
          >
            <Icon size={15} className="text-violet-400" />
            {label}
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            onPreview={() => setPreview(project)}
          />
        ))}
      </div>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.title} screenshot`}
          tabIndex={0}
          autoFocus
          onKeyDown={(event) => {
            if (event.key === "Escape") setPreview(null);
          }}
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl sm:p-10"
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setPreview(null)}
            className="absolute right-5 top-5 rounded-full border border-white/20 bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <X size={24} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-6xl"
          >
            <h3 className="mb-4 text-xl font-bold text-white">
              {preview.title}
            </h3>

            <Image
              src={preview.image}
              alt={`${preview.title} full screenshot`}
              width={1400}
              height={950}
              className="max-h-[75vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}