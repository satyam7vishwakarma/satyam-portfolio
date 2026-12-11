"use client";

import Image from "next/image";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiTypescript,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiExpress,
  SiSupabase,
  SiPrisma,
  SiSocketdotio,
} from "react-icons/si";

import { profile } from "@/lib/portfolio";

const technologies = [
  { name: "HTML5", Icon: FaHtml5, color: "#e34f26" },
  { name: "CSS3", Icon: FaCss3Alt, color: "#38bdf8" },
  { name: "JavaScript", Icon: FaJsSquare, color: "#f7df1e" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { name: "React", Icon: FaReact, color: "#61dafb" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "Node.js", Icon: FaNodeJs, color: "#68a063" },
  { name: "Express", Icon: SiExpress, color: "#ffffff" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#6395cf" },
  { name: "Tailwind", Icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Supabase", Icon: SiSupabase, color: "#3ecf8e" },
  { name: "Prisma", Icon: SiPrisma, color: "#cbd5e1" },
  { name: "Socket.IO", Icon: SiSocketdotio, color: "#ffffff" },
  { name: "Git", Icon: FaGitAlt, color: "#f05032" },
  { name: "GitHub", Icon: FaGithub, color: "#ffffff" },
];

export function ProfilePortrait() {
  return (
    <div className="portrait-panel glass">
      <div className="portrait-frame">
        <Image
          src={profile.photo}
          alt="Satyam Vishwakarma"
          width={400}
          height={480}
          className="portrait-image"
          sizes="(max-width: 640px) 220px, 260px"
        />
      </div>

      <div className="portrait-information">
        <span className="section-label">Meet the developer</span>

        <h3>{profile.name}</h3>

        <p>{profile.role}</p>

        <div className="portrait-availability">
          <span className="status-dot" />
          Open to work
        </div>

        <SocialLinks compact />
      </div>
    </div>
  );
}

export function SocialLinks({
  compact = false,
}: {
  compact?: boolean;
}) {
  const links = [
    {
      name: "GitHub",
      href: profile.github,
      Icon: FaGithub,
      external: true,
    },
    {
      name: "LinkedIn",
      href: profile.linkedin,
      Icon: FaLinkedin,
      external: true,
    },
    {
      name: "Email",
      href: `mailto:${profile.email}`,
      Icon: FaEnvelope,
      external: false,
    },
  ];

  return (
    <div className={`social-links ${compact ? "compact" : ""}`}>
      {links.map(({ name, href, Icon, external }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          title={name}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="social-link"
        >
          <Icon size={20} />
          {!compact && <span>{name}</span>}
        </a>
      ))}
    </div>
  );
}

export function TechnologyShowcase() {
  return (
    <div className="technology-showcase">
      {technologies.map(({ name, Icon, color }) => (
        <div
          key={name}
          className="technology-item glass"
          data-tech-card
        >
          <Icon
            size={34}
            style={{ color }}
            aria-hidden="true"
          />
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

export function ContactDetails() {
  return (
    <div className="contact-details">
      <a
        href={`mailto:${profile.email}`}
        className="contact-email"
      >
        <FaEnvelope />
        <span>{profile.email}</span>
      </a>

      <SocialLinks />
    </div>
  );
}