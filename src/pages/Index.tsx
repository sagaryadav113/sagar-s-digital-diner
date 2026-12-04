import { useState } from "react";
import {
  ArrowUpRight,
  Atom,
  Brain,
  Code2,
  Database,
  Dna,
  FlaskConical,
  GitBranch,
  Github,
  Mail,
  Menu,
  Microscope,
  Terminal,
  X,
} from "lucide-react";
import { LncRnaDiagram } from "@/components/ProjectDiagrams";

const TECH_STACK = [
  { name: "H-DOCK & AutoDock Vina", category: "Docking", Icon: Atom },
  { name: "PyMOL & 3Dmol.js", category: "3D Viz", Icon: Microscope },
  { name: "ViennaRNA & catRAPID", category: "RNA", Icon: Dna },
  { name: "Clustal Omega & BLAST", category: "Sequence", Icon: Brain },
  { name: "Ecotoxicology & Bioassays", category: "Wet Lab", Icon: FlaskConical },
  { name: "Python & Biopython", category: "Bioinfo", Icon: Terminal },
  { name: "JavaScript / HTML", category: "Web", Icon: Code2 },
  { name: "Supabase", category: "Data", Icon: Database },
  { name: "Git & Vercel", category: "Infra", Icon: GitBranch },
];

const LAB_HIGHLIGHTS = [
  {
    title: "lncRNA–Protein Structural Docking",
    detail:
      "Modeling RNA secondary structures, binding pockets, and chromatin-remodeling complexes with H-DOCK & PyMOL.",
    badge: "In Silico",
    Icon: Dna,
  },
  {
    title: "Neuroscience & Ecotoxicology Lab",
    detail:
      "Investigating neuroinflammation pathways and toxicant bioassay responses across academic & CSIR-IITR lab workflows.",
    badge: "Wet Lab",
    Icon: FlaskConical,
  },
  {
    title: "Browser-Native Bioinformatics",
    detail:
      "Building zero-install scientific software and 3D molecular visualizers archived with permanent Zenodo DOIs.",
    badge: "Open Science",
    Icon: Microscope,
  },
];

const FEATURED_WORK = [
  {
    title: "BIO-TOOLS SUITE",
    description:
      "Browser-native scientific software suite and PyMOL-style molecular docking visualizer archived on Zenodo.",
    tags: ["3Dmol.js", "JavaScript", "Zenodo DOI"],
    href: "https://biotools-suit.vercel.app",
    linkLabel: "biotools-suit.vercel.app",
    image: "/images/biotools-preview.jpg",
    imageAlt: "BioTools CADD browser-native molecular modeling interface",
  },
  {
    title: "BOOFFIN & BRINGE",
    description:
      "Research-focused social networking platform and automated daily scientific literature digest for researchers and students.",
    tags: ["Research Network", "AI Digest", "Full-Stack"],
    href: "https://letsbooffin.com",
    linkLabel: "letsbooffin.com",
    image: "/images/booffin-preview.jpg",
    imageAlt: "BooffIn scientific social network and research digest interface",
  },
  {
    title: "LNCRNA–PROTEIN DOCKING",
    description:
      "Computational structural biology study investigating interactions between SYTAS1/SYPAS1 lncRNAs and chromatin-remodeling proteins.",
    tags: ["H-DOCK", "PyMOL", "Clustal Omega"],
    href: "https://orcid.org/0009-0009-0994-7886",
    linkLabel: "ORCID Profile",
    Diagram: LncRnaDiagram,
  },
];

const EXPERIENCE = [
  {
    role: "Founder & Lead Developer",
    org: "BooffIn & BRINGE",
    period: "2026 – Present",
  },
  {
    role: "Summer Research Intern (Ecotoxicology)",
    org: "CSIR-Indian Institute of Toxicology Research (IITR), Lucknow",
    period: "2026",
  },
  {
    role: "BSc Neuroscience & Biological Sciences",
    org: "Amity University, Noida",
    period: "Undergraduate Researcher",
  },
];

const Index = () => {
  const [imgError, setImgError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] selection:bg-[#E8F0EC] selection:text-[#174D3A]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E5E2DC] bg-[#FAF9F6]/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between px-6">
          <a
            href="#home"
            className="text-sm font-bold tracking-[0.08em] text-[#111111] uppercase"
          >
            SAGAR YADAV
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#555555] sm:flex"
          >
            <a href="#home" className="transition-colors hover:text-[#111111]">
              Home
            </a>
            <a href="#projects" className="transition-colors hover:text-[#111111]">
              Projects
            </a>
            <a href="#about" className="transition-colors hover:text-[#111111]">
              About
            </a>
            <a href="#contact" className="transition-colors hover:text-[#111111]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/sagaryadav113"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] transition-colors hover:text-[#174D3A]"
              aria-label="Sagar Yadav on GitHub"
            >
              <Github className="h-4 w-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E2DC] bg-white text-[#111111] sm:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-6 py-3 sm:hidden"
          >
            <div className="flex flex-col gap-2.5 text-sm font-medium text-[#555555]">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#111111]"
              >
                Home
              </a>
              <a
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#111111]"
              >
                Projects
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#111111]"
              >
                About
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#111111]"
              >
                Contact
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-[960px] px-6">
        {/* Hero Section */}
        <section
          id="home"
          className="flex flex-col-reverse items-start justify-between gap-10 py-14 sm:py-20 md:flex-row md:items-center"
        >
          <div className="max-w-[580px]">
            <h1 className="text-[32px] font-bold leading-[1.14] tracking-[-0.025em] text-[#111111] sm:text-[42px]">
              Hey, I&apos;m Sagar Yadav. I study brains &amp; build scientific tools.
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#555555]">
              Neuroscience undergraduate at Amity University, computational structural
              biology researcher, and founder of BooffIn. Focused on lncRNA–protein
              interactions and browser-native bioinformatics software.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#174D3A]"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[#E5E2DC] bg-white px-5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center self-center md:self-auto">
            <div className="flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border border-[#E5E2DC] bg-white shadow-sm sm:h-[208px] sm:w-[208px]">
              {!imgError ? (
                <img
                  src="/headshot.jpg"
                  alt="Sagar Yadav"
                  width={208}
                  height={208}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span
                  aria-label="Sagar Yadav initials"
                  className="flex h-full w-full items-center justify-center bg-[#E8F0EC] text-4xl font-semibold tracking-tight text-[#174D3A]"
                >
                  SY
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Section 1: Research & Tech Stack */}
        <section aria-labelledby="stack-heading" className="pb-12">
          <h2
            id="stack-heading"
            className="text-[15px] font-semibold tracking-[-0.01em] text-[#111111]"
          >
            Research &amp; tech stack
          </h2>
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            {TECH_STACK.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5E2DC] bg-white px-3 py-1.5 text-sm font-medium text-[#111111]"
                >
                  <span className="inline-flex items-center gap-1 rounded bg-[#E8F0EC] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#174D3A]">
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    {item.category}
                  </span>
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Science, Lab & Bioinformatics Focus */}
        <section aria-labelledby="lab-heading" className="pb-14">
          <h2
            id="lab-heading"
            className="text-[15px] font-semibold tracking-[-0.01em] text-[#111111]"
          >
            Science, lab &amp; bioinformatics
          </h2>
          <div className="mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {LAB_HIGHLIGHTS.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E5E2DC] bg-white p-4 transition-colors hover:border-[#CFCBC2]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F0EC] text-[#174D3A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#555555]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[14px] font-semibold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#555555]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Featured Work */}
        <section id="projects" aria-labelledby="projects-heading" className="pb-16">
          <h2
            id="projects-heading"
            className="text-[18px] font-semibold tracking-[-0.015em] text-[#111111]"
          >
            Featured work
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FEATURED_WORK.map((project) => {
              const Diagram = project.Diagram;
              return (
                <article
                  key={project.title}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E5E2DC] bg-white transition-colors hover:border-[#CFCBC2]"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E5E2DC] bg-[#F4F2ED]">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      Diagram && <Diagram />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[13px] font-bold tracking-[0.04em] text-[#111111] uppercase">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.55] text-[#555555]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E5E2DC] bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#555555]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#174D3A] transition-colors hover:text-[#111111]"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 3: Bottom 3-Column Grid */}
        <section className="border-t border-[#E5E2DC] py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {/* Column 1: About */}
            <div id="about">
              <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[#111111]">
                About
              </h2>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#555555]">
                Undergraduate neuroscience researcher at Amity Institute of
                Neuropsychology &amp; Neurosciences (AINN), Amity University, Noida.
                My work bridges computational structural biology, neuroinflammation,
                and open-source scientific software for browser-native bioinformatics.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[13px] font-medium">
                <a
                  href="https://orcid.org/0009-0009-0994-7886"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#174D3A] underline decoration-[#E5E2DC] underline-offset-4 hover:decoration-[#174D3A]"
                >
                  ORCID
                </a>
                <a
                  href="https://doi.org/10.5281/zenodo.22675218"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#174D3A] underline decoration-[#E5E2DC] underline-offset-4 hover:decoration-[#174D3A]"
                >
                  Zenodo
                </a>
                <a
                  href="https://github.com/sagaryadav113"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#174D3A] underline decoration-[#E5E2DC] underline-offset-4 hover:decoration-[#174D3A]"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/sagar-yadav-40a550342"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#174D3A] underline decoration-[#E5E2DC] underline-offset-4 hover:decoration-[#174D3A]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://x.com/sagaryadav11_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#174D3A] underline decoration-[#E5E2DC] underline-offset-4 hover:decoration-[#174D3A]"
                >
                  @sagaryadav11_
                </a>
              </div>
            </div>

            {/* Column 2: Research & Experience */}
            <div>
              <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[#111111]">
                Research &amp; Experience
              </h2>
              <ol className="relative mt-4 space-y-5 border-l border-[#E5E2DC] pl-4">
                {EXPERIENCE.map((item) => (
                  <li key={item.role} className="relative">
                    <span
                      className="absolute -left-[20.5px] top-1.5 h-2 w-2 rounded-full bg-[#174D3A] ring-4 ring-[#FAF9F6]"
                      aria-hidden="true"
                    />
                    <p className="text-[13.5px] font-semibold leading-snug text-[#111111]">
                      {item.role}
                    </p>
                    <p className="mt-0.5 text-[13px] leading-snug text-[#555555]">
                      {item.org}
                    </p>
                    <p className="mt-0.5 text-[12px] font-medium text-[#174D3A]">
                      {item.period}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Column 3: Contact */}
            <div id="contact">
              <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[#111111]">
                Contact
              </h2>
              <p className="mt-3 text-[18px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#111111]">
                Let&apos;s collaborate on research or open science.
              </p>
              <a
                href="mailto:contact@webwithsagar.in"
                className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#111111] px-4 text-sm font-medium text-white transition-colors hover:bg-[#174D3A]"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>
              <div className="mt-4 flex items-center gap-4 text-[13px] font-medium text-[#555555]">
                <a
                  href="https://github.com/sagaryadav113"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111111]"
                >
                  GitHub
                </a>
                <a
                  href="https://x.com/sagaryadav11_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111111]"
                >
                  X
                </a>
                <a
                  href="https://orcid.org/0009-0009-0994-7886"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111111]"
                >
                  ORCID
                </a>
                <a
                  href="https://www.linkedin.com/in/sagar-yadav-40a550342"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111111]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E2DC]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center justify-between gap-2 px-6 py-6 text-[13px] text-[#555555] sm:flex-row">
          <span>© 2026 Sagar Yadav</span>
          <span>webwithsagar.in</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
