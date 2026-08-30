"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Code2,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Network,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, portfolio, socialLinks } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import profileImage from "../../puneeth.jpeg";

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10 flex max-w-3xl flex-col gap-4">
      <div className="flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-cyan-300/80">
        <span className="inline-block h-px w-8 bg-cyan-300/80" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-7 text-slate-300">{description}</p>
    </div>
  );
}

function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071018]/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-400/10 text-[0.7rem] font-semibold tracking-[0.2em] text-cyan-200">
            PK
          </span>
          <div className="leading-none">
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate-400">
              Puneeth
            </p>
            <p className="text-sm font-medium text-white">Portfolio</p>
          </div>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-sm text-slate-300 transition-colors hover:text-white"
            >
              <span>{item.label}</span>
              <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-cyan-300 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            type="button"
            className="rounded-full border border-cyan-400/40 bg-cyan-400/10 hover:bg-cyan-400/20"
            onClick={() => {
              window.location.hash = "#contact";
            }}
          >
            Let&apos;s connect
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger>
              <Button type="button" variant="ghost" size="icon" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] border-white/10 bg-slate-950/95 px-0 py-6 text-white sm:w-[380px]">
              <SheetHeader className="px-6 pb-2">
                <SheetTitle className="text-left text-lg font-medium text-white">
                  Navigation
                </SheetTitle>
                <SheetDescription className="text-left text-sm text-slate-400">
                  Explore Puneeth&apos;s portfolio sections.
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-2 px-4">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl border border-white/5 bg-white/2 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/6"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-6 px-4">
                <Button
                  type="button"
                  className="w-full rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                  onClick={() => {
                    setOpen(false);
                    window.location.hash = "#contact";
                  }}
                >
                  Let&apos;s connect
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

function HeroSection() {
  const personal = portfolio.personal_information;
  const summary = portfolio.professional_summary;
  const latestExperience = portfolio.experience[0];

  const backgroundNodes = [
    { left: "10%", top: "18%", delay: 0 },
    { left: "28%", top: "55%", delay: 0.6 },
    { left: "56%", top: "22%", delay: 1.1 },
    { left: "72%", top: "62%", delay: 0.3 },
    { left: "84%", top: "26%", delay: 0.9 },
  ];

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.18),transparent_32%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.12),transparent_34%),linear-gradient(180deg,#071018_0%,#0b1320_35%,#071018_100%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div {...reveal} className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/8 px-3 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              Data science + AI + full-stack
            </div>

            <h1 className="text-5xl font-semibold tracking-[-0.08em] text-white sm:text-6xl lg:text-7xl">
              {personal.name.split(" ").slice(0, 3).join(" ")}
              <span className="mt-2 block text-slate-300">{personal.name.split(" ").slice(3).join(" ")}</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              {summary.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
              {summary.professional_attributes.map((attribute) => (
                <span
                  key={attribute}
                  className="rounded-full border border-white/10 bg-slate-900/60 px-3 py-1.5"
                >
                  {attribute}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                type="button"
                className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                onClick={() => {
                  window.location.hash = "#projects";
                }}
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.06]"
              >
                <Code2 className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.06]"
              >
                <Network className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/6 p-4 text-sm text-slate-200 shadow-[0_0_0_1px_rgba(103,232,249,0.1)] backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.9)]" />
                <span className="font-medium text-white">Currently</span>
                <span className="text-slate-300">
                  {latestExperience.title} at {latestExperience.company}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.12 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-slate-950/60 p-4 shadow-[0_30px_80px_rgba(15,23,42,0.6)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),transparent_52%)]" />
              <div className="relative h-[520px] overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,#0b1320_0%,#0a111b_100%)]">
                <div className="absolute inset-0 opacity-80">
                  <svg viewBox="0 0 600 520" className="h-full w-full">
                    <path d="M70 140C140 110 185 160 260 155C317 152 355 105 420 110C488 115 530 160 560 190" stroke="rgba(103,232,249,0.42)" strokeWidth="1.5" fill="none" />
                    <path d="M82 360C150 320 208 245 260 268C330 296 370 410 460 390C500 382 538 348 560 318" stroke="rgba(59,130,246,0.38)" strokeWidth="1.5" fill="none" />
                    <path d="M210 100L160 300" stroke="rgba(148,163,184,0.2)" strokeWidth="1" fill="none" />
                    <path d="M365 138L312 344" stroke="rgba(148,163,184,0.2)" strokeWidth="1" fill="none" />
                    <path d="M470 220L420 378" stroke="rgba(148,163,184,0.2)" strokeWidth="1" fill="none" />
                  </svg>
                </div>

                {backgroundNodes.map((node) => (
                  <motion.span
                    key={`${node.left}-${node.top}`}
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: node.delay, duration: 0.8 }}
                    className="absolute h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]"
                    style={{ left: node.left, top: node.top }}
                  />
                ))}

                <div className="absolute left-7 top-7 rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-sm">
                  <div className="mb-2 flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.18em] text-slate-400">
                    <Code2 className="h-3.5 w-3.5 text-cyan-300" />
                    Systems
                  </div>
                  <div className="space-y-2 text-sm text-slate-200">
                    <p>Python</p>
                    <p>MySQL</p>
                    <p>Machine Learning</p>
                  </div>
                </div>

                <div className="absolute right-6 top-12 rounded-2xl border border-cyan-400/20 bg-cyan-400/8 p-4 text-right backdrop-blur-sm">
                  <div className="text-[0.64rem] uppercase tracking-[0.18em] text-cyan-200">AI / NLP</div>
                  <div className="mt-2 text-lg font-medium text-white">Sentiment flows</div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 rounded-[20px] border border-white/10 bg-slate-950/80 p-4 backdrop-blur-sm">
                  <div className="mb-3 flex items-center justify-between text-[0.62rem] uppercase tracking-[0.2em] text-slate-400">
                    <span>Signal map</span>
                    <span>Live</span>
                  </div>
                  <div className="grid grid-cols-4 gap-3 text-center text-xs text-slate-300">
                    <div className="rounded-xl border border-white/8 bg-slate-900/70 px-2 py-3">
                      <div className="text-xl font-semibold text-white">Data</div>
                      <div className="mt-1 text-[0.65rem] text-slate-400">Input</div>
                    </div>
                    <div className="rounded-xl border border-white/8 bg-slate-900/70 px-2 py-3">
                      <div className="text-xl font-semibold text-white">NLP</div>
                      <div className="mt-1 text-[0.65rem] text-slate-400">Process</div>
                    </div>
                    <div className="rounded-xl border border-white/8 bg-slate-900/70 px-2 py-3">
                      <div className="text-xl font-semibold text-white">AI</div>
                      <div className="mt-1 text-[0.65rem] text-slate-400">Model</div>
                    </div>
                    <div className="rounded-xl border border-white/8 bg-slate-900/70 px-2 py-3">
                      <div className="text-xl font-semibold text-white">UX</div>
                      <div className="mt-1 text-[0.65rem] text-slate-400">Output</div>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071018] via-[#071018]/60 to-transparent" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span>Research & product focus</span>
              </div>
              <div className="hidden items-center gap-2 text-slate-400 sm:flex">
                <MapPin className="h-4 w-4" />
                {personal.location}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const personal = portfolio.personal_information;
  const education = personal.education;

  return (
    <motion.section id="about" {...reveal} className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="A technical identity grounded in systems, data, and decision-making."
          description="Puneeth is a Computer Science student with a focus on Data Science and Big Data Analytics, building practical projects around machine learning, NLP, and full-stack web systems."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/60 p-7 shadow-[0_24px_80px_rgba(15,23,42,0.45)]">
            <p className="text-lg leading-8 text-slate-200">
              A Computer Science and Engineering student specializing in data science and big data analytics, Puneeth develops polished solutions that blend analytical thinking with practical engineering. He focuses on Python, databases, and machine learning workflows, with hands-on experience translating raw information into useful, production-minded systems.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Focus", "Data Science / Big Data Analytics"],
                ["Institute", "KL University"],
                ["CGPA", "9.14"],
                ["Location", personal.location],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                  <div className="text-[0.62rem] uppercase tracking-[0.2em] text-slate-400">
                    {label}
                  </div>
                  <div className="mt-2 text-base font-medium text-white">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-cyan-400/20 bg-cyan-400/6 p-7">
            <div className="flex items-center gap-3 text-cyan-200">
              <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 p-2">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.26em]">
                Profile snapshot
              </span>
            </div>

            <div className="mt-6 overflow-hidden rounded-[22px] border border-white/10 bg-[#09131d] p-4">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border border-white/10">
                  <Image
                    src={profileImage}
                    alt="Portrait of Koduru Puneeth Kumar Reddy"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">{personal.name}</p>
                  <p className="mt-1 text-sm text-slate-300">{education.degree}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <Building2 className="h-4 w-4 text-cyan-300" />
                  <span>{education.institution}</span>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-4 w-4 text-cyan-300" />
                  <span>CGPA: {education.cgpa}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-cyan-300" />
                  <span>{personal.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function SkillsSection({
  activeSkill,
  setActiveSkill,
}: {
  activeSkill: string | null;
  setActiveSkill: (value: string | null) => void;
}) {
  const skillGroups = Object.entries(portfolio.skills) as Array<[string, string[]]>;

  return (
    <motion.section id="skills" {...reveal} className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="A focused stack across data, AI, and modern web engineering."
          description="The skill set is grouped to reflect the actual portfolio data and project context, with interactive highlighting to connect related technologies to the featured work."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map(([groupTitle, items]) => (
            <motion.div
              key={groupTitle}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-[26px] border border-white/10 bg-slate-900/60 p-5"
            >
              <div className="mb-4 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-slate-400">
                {groupTitle}
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-label={`Highlight ${item}`}
                    onMouseEnter={() => setActiveSkill(item)}
                    onMouseLeave={() => setActiveSkill(null)}
                    onFocus={() => setActiveSkill(item)}
                    onBlur={() => setActiveSkill(null)}
                    className={cn(
                      "rounded-full border px-2.5 py-1.5 text-sm transition-all duration-200",
                      activeSkill === item
                        ? "border-cyan-400/50 bg-cyan-400/12 text-cyan-100 shadow-[0_0_20px_rgba(103,232,249,0.12)]"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/25 hover:text-white"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function ProjectsSection({ activeSkill }: { activeSkill: string | null }) {
  const projectMatchesSkill = (project: (typeof portfolio.projects)[number]) => {
    if (!activeSkill) return false;

    return (
      project.technologies.includes(activeSkill) ||
      project.category.includes(activeSkill) ||
      project.skills_demonstrated.includes(activeSkill)
    );
  };

  return (
    <motion.section id="projects" {...reveal} className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Built around data, language systems, and healthcare operations."
          description="Each project emphasizes a distinct technical identity while remaining grounded in the portfolio data and the technologies Puneeth has actually used."
        />

        <div className="space-y-8">
          {portfolio.projects.map((project, index) => {
            const highlighted = projectMatchesSkill(project);
            const isNlpProject = project.name === "Election Sentiment Analysis System";

            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className={cn(
                  "overflow-hidden rounded-[30px] border bg-slate-900/60 transition-all duration-300",
                  highlighted
                    ? "border-cyan-400/40 bg-cyan-400/[0.04] shadow-[0_0_0_1px_rgba(103,232,249,0.12)]"
                    : "border-white/10"
                )}
              >
                <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-slate-400">
                      <span>{project.date}</span>
                      <span className="text-slate-600">•</span>
                      {project.category.map((category) => (
                        <span key={category}>{category}</span>
                      ))}
                    </div>

                    <h3 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-white">
                      {project.name}
                    </h3>

                    <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className={cn(
                            "rounded-full border px-2.5 py-1.5 text-xs text-slate-300",
                            highlighted && projectMatchesSkill(project)
                              ? "border-cyan-400/35 bg-cyan-400/10"
                              : "border-white/10 bg-white/[0.02]"
                          )}
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 grid gap-8 md:grid-cols-2">
                      <div>
                        <div className="mb-3 text-[0.7rem] uppercase tracking-[0.22em] text-slate-400">
                          Key Features
                        </div>
                        <ul className="space-y-3 text-sm text-slate-300">
                          {project.features.map((feature) => (
                            <li key={feature} className="flex gap-3">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        {project.nlp_techniques && project.nlp_techniques.length > 0 ? (
                          <>
                            <div className="mb-3 text-[0.7rem] uppercase tracking-[0.22em] text-slate-400">
                              Techniques
                            </div>
                            <ul className="space-y-3 text-sm text-slate-300">
                              {project.nlp_techniques.map((technique) => (
                                <li key={technique} className="flex gap-3">
                                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                                  <span>{technique}</span>
                                </li>
                              ))}
                            </ul>
                          </>
                        ) : (
                          <>
                            <div className="mb-3 text-[0.7rem] uppercase tracking-[0.22em] text-slate-400">
                              System model
                            </div>
                            <ul className="space-y-3 text-sm text-slate-300">
                              {project.database?.design?.map((entry) => (
                                <li key={entry} className="flex gap-3">
                                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                                  <span>{entry}</span>
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    </div>

                    {project.methods && project.methods.length > 0 && (
                      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                        <div className="text-[0.7rem] uppercase tracking-[0.22em] text-slate-400">
                          Method
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {project.methods.map((method) => (
                            <span
                              key={method}
                              className="rounded-full border border-cyan-400/25 bg-cyan-400/8 px-2.5 py-1.5 text-xs text-cyan-100"
                            >
                              {method}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="relative min-h-[320px] border-t border-white/10 bg-[#08131d] lg:border-t-0 lg:border-l">
                    {isNlpProject ? <NlpPipelineVisual /> : <HealthcareSystemVisual />}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

function NlpPipelineVisual() {
  const pipelineSteps = [
    "Input text",
    "Tokenization",
    "Stopword removal",
    "Stemming",
    "Lemmatization",
    "TextBlob",
    "Sentiment",
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.1),transparent_26%),linear-gradient(180deg,#071018_0%,#0a1221_100%)] p-6">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[length:24px_24px]" />
      <div className="relative flex h-full flex-col justify-center gap-4">
        {pipelineSteps.map((step, index) => (
          <div key={step} className="relative flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-400/6 text-[0.64rem] font-medium text-cyan-100">
              {index + 1}
            </div>
            <div className="flex-1 rounded-2xl border border-white/8 bg-slate-900/70 px-3 py-2 text-sm text-slate-200 shadow-sm">
              {step}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HealthcareSystemVisual() {
  const roles = ["Admin", "Doctor", "Patient"];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_50%_12%,rgba(34,211,238,0.1),transparent_35%),linear-gradient(180deg,#071018_0%,#0d1825_100%)] p-6">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[length:22px_22px]" />
      <div className="relative flex h-full flex-col justify-between gap-5">
        <div className="grid gap-3 sm:grid-cols-3">
          {roles.map((role) => (
            <div key={role} className="rounded-2xl border border-white/8 bg-slate-900/70 p-3 text-center text-sm text-slate-200">
              {role}
            </div>
          ))}
        </div>

        <div className="rounded-[24px] border border-cyan-400/25 bg-cyan-400/6 p-4">
          <div className="mb-3 flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.22em] text-cyan-200">
            <Database className="h-3.5 w-3.5" />
            Healthcare data flow
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-white/8 bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
              <span>Appointments</span>
              <span className="text-cyan-200">Live</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/8 bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
              <span>Prescription</span>
              <span className="text-cyan-200">Records</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/8 bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
              <span>Availability</span>
              <span className="text-cyan-200">RBAC</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExperienceSection() {
  const currentExperience = portfolio.experience[0];

  return (
    <motion.section id="experience" {...reveal} className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Applied work in analytics and real-world AI problem solving."
          description="Puneeth’s experience reflects data-focused project work and practical exposure to modern AI and analysis workflows."
        />

        <div className="relative ml-0 md:ml-8">
          <div className="absolute left-3 top-0 h-full w-px bg-white/10" />
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="relative rounded-[28px] border border-white/10 bg-slate-900/60 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 text-cyan-200">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/8">
                <BriefcaseBusiness className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[0.68rem] uppercase tracking-[0.22em] text-slate-400">
                  Data Science Intern
                </div>
                <div className="mt-1 text-lg font-medium text-white">
                  {currentExperience.company}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
                Remote
              </span>
              <span className="text-slate-500">•</span>
              <span>{currentExperience.start_date} – {currentExperience.end_date}</span>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="mb-3 text-[0.68rem] uppercase tracking-[0.22em] text-slate-400">
                  Responsibilities
                </div>
                <ul className="space-y-3 text-sm text-slate-300">
                  {currentExperience.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-3 text-[0.68rem] uppercase tracking-[0.22em] text-slate-400">
                  Skills used
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentExperience.skills_used.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-cyan-400/25 bg-cyan-400/8 px-2.5 py-1.5 text-xs text-cyan-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

function EducationSection() {
  const educationHistory = portfolio.education_history;
  const primary = educationHistory[0];
  const previous = educationHistory.slice(1);

  return (
    <motion.section id="education" {...reveal} className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title="A foundation in engineering, data, and problem-solving."
          description="Education reflects an ongoing academic path in computer science with emphasis on analytical and technical capabilities."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/60 p-7">
            <div className="flex items-center gap-3 text-cyan-200">
              <GraduationCap className="h-5 w-5" />
              <span className="text-[0.68rem] uppercase tracking-[0.22em]">
                Current degree
              </span>
            </div>
            <div className="mt-6">
              <h3 className="text-2xl font-semibold text-white">{primary.institution}</h3>
              <p className="mt-2 text-base text-slate-300">{primary.qualification}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
                  {primary.years}
                </span>
                <span className="rounded-full border border-cyan-400/25 bg-cyan-400/8 px-2.5 py-1.5 text-cyan-100">
                  CGPA {primary.cgpa}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-slate-900/60 p-7">
            <div className="text-[0.68rem] uppercase tracking-[0.22em] text-slate-400">
              Prior education
            </div>
            <div className="mt-6 space-y-4">
              {previous.map((item) => (
                <div key={item.institution} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                  <div className="font-medium text-white">{item.institution}</div>
                  <div className="mt-1 text-sm text-slate-300">{item.qualification}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-400">
                    {item.year ?? item.years}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function CertificationsSection() {
  return (
    <motion.section id="certifications" {...reveal} className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Academic and professional validation aligned with the technical focus."
          description="Certifications present a clear signal of foundational engineering skills and communication capability without exaggerating the profile."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {portfolio.certifications.map((item) => (
            <div key={item.name} className="rounded-[24px] border border-white/10 bg-slate-900/60 p-6">
              <div className="flex items-center gap-3 text-cyan-300">
                <Sparkles className="h-4 w-4" />
                <span className="text-[0.66rem] uppercase tracking-[0.2em]">Achievement</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.name}</h3>
              <p className="mt-2 text-slate-300">{item.course ?? item.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function ContactSection() {
  const personal = portfolio.personal_information;

  return (
    <motion.section id="contact" {...reveal} className="px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[32px] border border-cyan-400/20 bg-[linear-gradient(135deg,rgba(34,211,238,0.08),rgba(15,23,42,0.75))] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-cyan-200">
                <Network className="h-3.5 w-3.5" />
                Contact
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.06em] text-white sm:text-5xl">
                Let&apos;s build systems that turn information into real value.
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={socialLinks.email}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-cyan-300"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.06]"
              >
                <Network className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.06]"
              >
                <Code2 className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            <a href={socialLinks.email} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]">
              <div className="text-[0.66rem] uppercase tracking-[0.22em] text-slate-400">Email</div>
              <div className="mt-3 font-medium text-white">{personal.email}</div>
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]">
              <div className="text-[0.66rem] uppercase tracking-[0.22em] text-slate-400">LinkedIn</div>
              <div className="mt-3 font-medium text-white">{personal.linkedin}</div>
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm text-slate-200 transition-colors hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]">
              <div className="text-[0.66rem] uppercase tracking-[0.22em] text-slate-400">GitHub</div>
              <div className="mt-3 font-medium text-white">{personal.github}</div>
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default function PortfolioPage() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#071018] text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.10),transparent_28%)]" />
      <div className="relative z-10">
        <SiteNav />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection activeSkill={activeSkill} setActiveSkill={setActiveSkill} />
          <ProjectsSection activeSkill={activeSkill} />
          <ExperienceSection />
          <EducationSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
          Built for data, AI, and systems work.
        </footer>
      </div>
    </div>
  );
}
