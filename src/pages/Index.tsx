import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Brain,
  Code2,
  Download,
  FlaskConical,
  Github,
  GraduationCap,
  Mail,
  Menu,
  Microscope,
  X,
} from "lucide-react";
import { LncRnaDiagram } from "@/components/ProjectDiagrams";

const EDUCATION = [
  {
    institution: "Amity University, Noida",
    degree: "Bachelor of Science (BS), Neuroscience",
    period: "Sep 2024 – Sep 2028",
    note: "Amity Institute of Neuropsychology & Neurosciences (AINN)",
  },
  {
    institution: "City Montessori School, Lucknow",
    degree: "Primary & Secondary Education",
    period: "Apr 2010 – Apr 2022",
    note: "Lucknow, Uttar Pradesh",
  },
];

const RESEARCH_PROJECTS = [
  {
    title: "BIO-TOOLS SUITE",
    badge: "Open-Source Platform",
    description:
      "Browser-native drug screening and design platform supporting protein–small molecule, protein–RNA/DNA, protein–protein, and protein–peptide docking, plus in-browser transcriptomics & differential expression (Enhanced Volcano Plot, Dual-Panel PCA with marginal distributions, Multi-Cohort Pathway Dot Matrix, and DEG candidates).",
    tags: ["AutoDock Vina", "3Dmol.js", "Transcriptomics", "Zenodo DOI"],
    href: "https://biotools-suit.vercel.app",
    linkLabel: "Launch BioTools Suite",
    image: "/images/biotools-preview.jpg",
    imageAlt: "BioTools CADD browser-native molecular modeling interface",
  },
  {
    title: "BOOFFIN & BRINGE",
    badge: "Research Network",
    description:
      "Research-focused social networking platform and automated daily scientific literature digest helping researchers and students discover papers, share preprints, and track research impact.",
    tags: ["Research Network", "AI Digest", "Full-Stack"],
    href: "https://letsbooffin.com",
    linkLabel: "Visit BooffIn",
    image: "/images/booffin-preview.jpg",
    imageAlt: "BooffIn scientific social network and research digest interface",
  },
  {
    title: "LNCRNA–ASD & SCHIZOPHRENIA DOCKING",
    badge: "Computational Biology",
    description:
      "Analyzing the role of long non-coding RNAs (lncRNAs) with major ASD-related proteins across human developmental stages, alongside batch molecular docking and interaction visualization of FDA-approved drugs against schizophrenia targets.",
    tags: ["H-DOCK", "Batch Docking", "PyMOL", "ViennaRNA"],
    href: "https://orcid.org/0009-0009-0994-7886",
    linkLabel: "ORCID Profile",
    Diagram: LncRnaDiagram,
  },
  {
    title: "ZEBRAFISH BEHAVIORAL DEEP LEARNING",
    badge: "Ongoing · Classified",
    description:
      "Deep learning–assisted behavioral quantification and computer-vision analysis in Zebrafish (Danio rerio) larval and Autism Spectrum Disorder (ASD) models.",
    tags: ["Danio rerio", "CNN Vision", "Neurobehavior"],
  },
];

const EXPERIENCE = [
  {
    role: "Undergraduate Zebrafish Lab Researcher",
    org: "Amity Institute of Neuropsychology & Neurosciences (AINN), Amity University, Noida",
    period: "1.5 Years · Ongoing",
    points: [
      "Studying behavioral changes and neurodevelopmental effects in Zebrafish (Danio rerio) larval and Autism Spectrum Disorder (ASD) models, including colony maintenance and experimentation.",
      "Dedicated 9 months to in-silico drug screening and molecular docking for neurodevelopmental and psychiatric targets.",
    ],
  },
  {
    role: "Summer Research Intern (Ecotoxicology)",
    org: "CSIR–Indian Institute of Toxicology Research (IITR), Lucknow",
    period: "2 Months · 2026",
    points: [
      'Project: "In Silico Screening and Molecular Validation Techniques of Potential Neurotoxic Compounds using Zebrafish (Danio rerio) Model" under the supervision of Dr. S. Anbumani.',
      "Wet-lab training in non-invasive gDNA isolation from adult zebrafish via fin-clipping, qPCR, and agarose gel electrophoresis.",
    ],
  },
  {
    role: "Founder & Lead Developer",
    org: "BooffIn & BRINGE",
    period: "2026 – Present",
    points: [
      "Built a research-focused social networking platform and automated daily scientific literature digest for researchers and students.",
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: "Wet-Lab & Model Organisms",
    Icon: FlaskConical,
    items: [
      "Zebrafish (Danio rerio) Husbandry",
      "Larval & ASD Behavioral Assays",
      "Non-Invasive Fin-Clipping",
      "gDNA Isolation",
      "qPCR",
      "Agarose Gel Electrophoresis",
    ],
  },
  {
    title: "In-Silico & Bioinformatics",
    Icon: Microscope,
    items: [
      "AutoDock Vina",
      "H-DOCK",
      "GROMACS (MD Simulation)",
      "PyMOL & 3Dmol.js",
      "AlphaFold",
      "OpenBabel & SwissADME",
      "Cytoscape",
      "catRAPIDomics",
      "RNAcomposer & RNAfold",
      "Clustal Omega",
    ],
  },
  {
    title: "Programming, AI & Infra",
    Icon: Code2,
    items: [
      "Python",
      "JavaScript / HTML",
      "Deep Learning (CNN Vision)",
      "Linux",
      "Supabase",
      "Git & Vercel",
      "AI-Assisted Engineering",
    ],
  },
];

const PUBLICATIONS = [
  {
    type: "Manuscript · Under Review",
    title:
      "Long Non-Coding RNA Interactions & Molecular Dynamics Screening Study",
    meta: "Submitted for peer review · Ongoing computational structural biology research",
    href: "https://orcid.org/0009-0009-0994-7886",
    linkLabel: "ORCID",
  },
  {
    type: "Zenodo Software · v1",
    title:
      "BioTools Suite: Integrated In-Browser Computational Drug Discovery & Biophysics Platform",
    meta: "Published September 9, 2026 · DOI: 10.5281/zenodo.22675217",
    href: "https://doi.org/10.5281/zenodo.22675217",
    linkLabel: "View DOI",
  },
  {
    type: "Open Source · GitHub",
    title: "Bioinformatics & Scientific Software Repositories",
    meta: "github.com/sagaryadav113",
    href: "https://github.com/sagaryadav113",
    linkLabel: "GitHub",
  },
];

const ACHIEVEMENTS = [
  {
    title: "Class Representative (2024 – 2026)",
    detail:
      "Served as Class Representative for 2 years at Amity University, Noida.",
  },
  {
    title: "CSIR–IITR Summer Research Internship",
    detail:
      'Completed summer research internship under Dr. S. Anbumani on "In Silico Screening and Molecular Validation Techniques of Potential Neurotoxic Compounds using Zebrafish (Danio rerio) Model".',
  },
  {
    title: "Model & Poster Presentation — ACAI (March 2026)",
    detail:
      'Presented "A Unified Full-Stack Ecosystem for Academic Automation and LLM-Driven Student Support" at Amity Centre for Artificial Intelligence (ACAI).',
  },
  {
    title: "IBRO-APRC 5-Day Workshop Volunteer (Nov 2025)",
    detail:
      "Volunteered and contributed to the 5-day International Brain Research Organization (IBRO)-APRC workshop organized by AINN, Amity University.",
  },
  {
    title: "17th Annual IANR & 7th SRS Conference (Oct 2025)",
    detail:
      'Attended the joint International Association of Neurorestoratology & Society of Regenerative Sciences conference ("From Innovation to Intervention") in New Delhi, including Youth Forum & Pediatric Neurorestoratology sessions.',
  },
  {
    title: "CRISPR & Gene Editing Workshop — IIT Delhi (Mar 2026)",
    detail:
      "Completed hands-on workshop on CRISPR and genome editing technologies at IIT Delhi.",
  },
  {
    title: "Brain Modeling Workshop — Neurogati, IIT Madras (Dec 2026)",
    detail:
      "Attended computational brain modeling workshop organized by Neurogati (IIT Madras).",
  },
  {
    title: "AI for Science & Social Good — ACAI (Jan 2026)",
    detail:
      "Participated in the 2-day India-AI Impact Summit 2026 pre-summit workshop organized by Amity Centre for Artificial Intelligence.",
  },
  {
    title: "Hybrid CNN–Transformer–Graph Workshop — Think(AI) (Nov 2026)",
    detail:
      "1-day hands-on workshop on hybrid architectures for Alzheimer's & breast cancer detection and agentic multi-agent systems.",
  },
  {
    title: "Molecular Docking & MD Simulation Certification",
    detail:
      "Completed specialized bioinformatics training on molecular docking and molecular dynamics simulation on Udemy.",
  },
];

const SectionHeading = ({
  num,
  title,
  id,
}: {
  num: string;
  title: string;
  id: string;
}) => (
  <div className="mb-6 flex items-baseline gap-3">
    <span className="font-mono text-xs font-semibold tracking-wider text-[#174D3A]">
      {num}
    </span>
    <span className="text-[#CFCBC2]" aria-hidden="true">
      —
    </span>
    <h2
      id={id}
      className="text-[15px] font-bold tracking-[0.06em] text-[#111111] uppercase"
    >
      {title}
    </h2>
  </div>
);

const Index = () => {
  const [imgError, setImgError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] selection:bg-[#E8F0EC] selection:text-[#174D3A]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E5E2DC] bg-[#FAF9F6]/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-12">
          <a
            href="#home"
            className="text-sm font-bold tracking-[0.08em] text-[#111111] uppercase"
          >
            SAGAR YADAV
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 text-[13px] font-medium text-[#555555] md:flex"
          >
            <a href="#about" className="transition-colors hover:text-[#111111]">
              About
            </a>
            <a
              href="#education"
              className="transition-colors hover:text-[#111111]"
            >
              Education
            </a>
            <a
              href="#research"
              className="transition-colors hover:text-[#111111]"
            >
              Research
            </a>
            <a
              href="#experience"
              className="transition-colors hover:text-[#111111]"
            >
              Experience
            </a>
            <a href="#skills" className="transition-colors hover:text-[#111111]">
              Skills
            </a>
            <a
              href="#publications"
              className="transition-colors hover:text-[#111111]"
            >
              Publications
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-[#111111]"
            >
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E2DC] bg-white text-[#111111] md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-6 py-3 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#555555]">
              {[
                ["#about", "01 · About"],
                ["#education", "02 · Education"],
                ["#research", "03 · Research"],
                ["#experience", "04 · Experience"],
                ["#skills", "05 · Skills"],
                ["#publications", "06 · Publications"],
                ["#achievements", "07 · Achievements"],
                ["#contact", "08 · Contact"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 hover:text-[#111111]"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        {/* Hero */}
        <section
          id="home"
          className="flex flex-col-reverse items-start justify-between gap-10 py-14 sm:py-20 md:flex-row md:items-center"
        >
          <div className="max-w-[740px]">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#174D3A] uppercase">
              NEUROSCIENCE · RESEARCH · COMPUTATIONAL BIOLOGY
            </p>
            <h1 className="mt-3 text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-[#111111] sm:text-[46px]">
              Sagar Yadav
            </h1>
            <p className="mt-3 text-[18px] font-medium leading-[1.45] tracking-[-0.01em] text-[#111111] sm:text-[20px]">
              Exploring the intersection of neuroscience, biology and artificial
              intelligence.
            </p>
            <p className="mt-3.5 text-[15px] leading-[1.65] text-[#555555]">
              Neuroscience undergraduate at Amity University, Noida, working
              across wet-lab Zebrafish (<em>Danio rerio</em>) neurobehavioral
              models, computational structural biology, and open-source
              bioinformatics. Focused on lncRNA–protein interactions in
              neurodevelopmental disorders and building browser-native drug
              discovery tools.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#research"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#111111] px-5 text-sm font-medium text-white transition-colors hover:bg-[#174D3A]"
              >
                View my research
              </a>
              <a
                href="mailto:sagaryadav1062@gmail.com?subject=CV%20Request%20-%20Sagar%20Yadav"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#E5E2DC] bg-white px-4 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                <Download className="h-4 w-4 text-[#174D3A]" />
                <span>Download CV</span>
              </a>
              <a
                href="#contact"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[#E5E2DC] bg-white px-4 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                Contact me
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

        {/* 01 — ABOUT ME */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading num="01" title="About Me" id="about-heading" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <p className="text-[15px] leading-[1.7] text-[#555555] md:col-span-2">
              I am an undergraduate neuroscience researcher at the Amity
              Institute of Neuropsychology &amp; Neurosciences (AINN), Amity
              University, Noida, and founder of BooffIn. My academic journey
              combines wet-lab behavioral and molecular biology in{" "}
              <em>Danio rerio</em> with computational structural biology,
              in-silico drug screening, and AI-driven scientific tooling—aiming
              to uncover RNA–protein mechanisms in neurodevelopmental disorders
              and make computational biophysics accessible directly in the
              browser.
            </p>
            <div className="rounded-xl border border-[#E5E2DC] bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#174D3A] uppercase">
                <Brain className="h-4 w-4" aria-hidden="true" />
                <span>Research Focus</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-[#555555]">
                <li>• lncRNA–protein interactions in ASD</li>
                <li>• FDA drug batch docking (Schizophrenia)</li>
                <li>• Zebrafish (Danio rerio) neurobehavior</li>
                <li>• Browser-native CADD &amp; transcriptomics</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 02 — EDUCATION */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading num="02" title="Education" id="education-heading" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-xl border border-[#E5E2DC] bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F0EC] text-[#174D3A]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium text-[#174D3A]">
                    {edu.period}
                  </span>
                </div>
                <h3 className="mt-3 text-[15px] font-semibold text-[#111111]">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-[13.5px] font-medium text-[#111111]">
                  {edu.degree}
                </p>
                <p className="mt-1 text-[12.5px] text-[#555555]">{edu.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 — RESEARCH & PROJECTS */}
        <section
          id="research"
          aria-labelledby="research-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading
            num="03"
            title="Research & Projects"
            id="research-heading"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {RESEARCH_PROJECTS.map((project) => {
              const Diagram = project.Diagram;
              return (
                <article
                  key={project.title}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E5E2DC] bg-white transition-colors hover:border-[#CFCBC2]"
                >
                  {(project.image || Diagram) && (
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
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[13px] font-bold tracking-[0.04em] text-[#111111] uppercase">
                        {project.title}
                      </h3>
                      <span className="rounded-full bg-[#E8F0EC] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#174D3A]">
                        {project.badge}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#555555]">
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

                    {project.href && (
                      <div className="mt-auto pt-4">
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#174D3A] transition-colors hover:text-[#111111]"
                        >
                          <span>{project.linkLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 04 — EXPERIENCE */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading num="04" title="Experience" id="experience-heading" />
          <ol className="relative space-y-6 border-l border-[#E5E2DC] pl-5">
            {EXPERIENCE.map((item) => (
              <li key={item.role} className="relative">
                <span
                  className="absolute -left-[25.5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#174D3A] ring-4 ring-[#FAF9F6]"
                  aria-hidden="true"
                />
                <div className="rounded-xl border border-[#E5E2DC] bg-white p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[#111111]">
                      {item.role}
                    </h3>
                    <span className="text-[12px] font-semibold text-[#174D3A]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13.5px] font-medium text-[#555555]">
                    {item.org}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[13.5px] leading-[1.6] text-[#555555]">
                    {item.points.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 05 — SKILLS & TECHNOLOGIES */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading
            num="05"
            title="Skills & Technologies"
            id="skills-heading"
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => {
              const Icon = group.Icon;
              return (
                <div
                  key={group.title}
                  className="rounded-xl border border-[#E5E2DC] bg-white p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F0EC] text-[#174D3A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-[14px] font-semibold text-[#111111]">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-1 text-[12px] font-medium text-[#111111]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 06 — PUBLICATIONS & PRESENTATIONS */}
        <section
          id="publications"
          aria-labelledby="publications-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading
            num="06"
            title="Publications & Presentations"
            id="publications-heading"
          />
          <div className="space-y-3.5">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.title}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5E2DC] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#E8F0EC] px-2 py-0.5 text-[11px] font-semibold text-[#174D3A]">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    {pub.type}
                  </span>
                  <h3 className="mt-2 text-[14.5px] font-semibold text-[#111111]">
                    {pub.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#555555]">{pub.meta}</p>
                </div>
                <a
                  href={pub.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-1.5 text-[12.5px] font-semibold text-[#174D3A] transition-colors hover:border-[#174D3A]"
                >
                  <span>{pub.linkLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 07 — ACHIEVEMENTS & ACTIVITIES */}
        <section
          id="achievements"
          aria-labelledby="achievements-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading
            num="07"
            title="Achievements & Activities"
            id="achievements-heading"
          />
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E5E2DC] bg-white p-4"
              >
                <div className="flex items-start gap-2.5">
                  <Award
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-[13.5px] font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.55] text-[#555555]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 08 — CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading num="08" title="Contact" id="contact-heading" />
          <div className="grid grid-cols-1 gap-6 rounded-xl border border-[#E5E2DC] bg-white p-6 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.015em] text-[#111111]">
                Let&apos;s collaborate on neuroscience, bioinformatics, or open
                science.
              </h3>
              <div className="mt-4 space-y-1.5 text-[13.5px] text-[#555555]">
                <p>
                  Personal:{" "}
                  <a
                    href="mailto:sagaryadav1062@gmail.com"
                    className="font-medium text-[#174D3A] underline decoration-[#E5E2DC] underline-offset-4 hover:decoration-[#174D3A]"
                  >
                    sagaryadav1062@gmail.com
                  </a>
                </p>
                <p>
                  Academic:{" "}
                  <a
                    href="mailto:sagar.yadav6@s.amity.edu"
                    className="font-medium text-[#174D3A] underline decoration-[#E5E2DC] underline-offset-4 hover:decoration-[#174D3A]"
                  >
                    sagar.yadav6@s.amity.edu
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="mailto:sagaryadav1062@gmail.com"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#111111] px-4 text-sm font-medium text-white transition-colors hover:bg-[#174D3A]"
              >
                <Mail className="h-4 w-4" />
                <span>Email Sagar</span>
              </a>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] font-medium text-[#555555]">
                <a
                  href="https://www.linkedin.com/in/sagar-yadav-40a550342"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111111]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/sagaryadav113"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111111]"
                >
                  GitHub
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
                  href="https://www.letsbooffin.com/profile/27611b22-0a90-449f-9b13-521ff0d6b7b4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111111]"
                >
                  BooffIn
                </a>
                <a
                  href="https://x.com/sagaryadav11_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#111111]"
                >
                  X
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E2DC]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-6 py-6 text-[13px] text-[#555555] sm:flex-row sm:px-10 lg:px-12">
          <span>© 2026 Sagar Yadav</span>
          <span>webwithsagar.in</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
