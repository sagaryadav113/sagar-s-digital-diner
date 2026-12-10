import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Brain,
  Code2,
  Download,
  FlaskConical,
  Github,
  GraduationCap,
  Images,
  Mail,
  Menu,
  Microscope,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AchievementGallery } from "@/components/AchievementGallery";
import { HeroBackgroundArt } from "@/components/HeroBackgroundArt";
import { MobileCVView } from "@/components/MobileCVView";
import { Reveal } from "@/components/Reveal";
import { SkillLogo } from "@/components/SkillLogos";
import { buildServiceMailtoUrl, buildWhatsAppUrl } from "@/lib/serviceConfig";
import achievementImagesManifest from "@/data/achievementImages.json";

const AFFILIATIONS = [
  { name: "Amity University", src: "/images/affiliations/amity.png" },
  { name: "IBRO", src: "/images/affiliations/ibro.png" },
  { name: "CSIR–IITR Lucknow", src: "/images/affiliations/iitr.png" },
  { name: "IIT Delhi", src: "/images/affiliations/iitd.png" },
  { name: "IIT Madras", src: "/images/affiliations/iitm.png" },
];

const EDUCATION = [
  {
    institution: "Amity University, Noida",
    degree: "Bachelor of Science (BS), Neuroscience",
    period: "Sep 2024 – Sep 2028",
    note: "Amity Institute of Neuropsychology & Neurosciences (AINN)",
    logo: "/images/amity-logo.png",
    logoAlt: "Amity University logo",
  },
  {
    institution: "City Montessori School, Lucknow",
    degree: "Primary & Secondary Education",
    period: "Apr 2010 – Apr 2022",
    note: "Lucknow, Uttar Pradesh",
    logo: "/images/cms-logo.png",
    logoAlt: "City Montessori School logo",
  },
];

const RESEARCH_PROJECTS = [
  {
    title: "LNCRNA–ASD & SCHIZOPHRENIA DOCKING",
    badge: "Computational Biology",
    description:
      "Analyzing the role of long non-coding RNAs (lncRNAs) with major ASD-related proteins across human developmental stages, alongside batch molecular docking and interaction visualization of FDA-approved drugs against schizophrenia targets.",
    tags: ["H-DOCK", "Batch Docking", "PyMOL", "ViennaRNA"],
    href: "https://orcid.org/0009-0009-0994-7886",
    linkLabel: "ORCID Profile",
    image: "/images/docking-preview.jpg",
    imageAlt: "PyMOL and AutoDockTools molecular docking visualization",
  },
  {
    title: "BIO-TOOLS SUITE",
    badge: "Open-Source Platform",
    description:
      "Browser-native drug screening and design platform supporting protein–small molecule, protein–RNA/DNA, protein–protein, and protein–peptide docking, plus in-browser transcriptomics & differential expression (Enhanced Volcano Plot, Dual-Panel PCA with marginal distributions, Multi-Cohort Pathway Dot Matrix, and DEG candidates).",
    tags: ["AutoDock Vina", "3Dmol.js", "Transcriptomics", "Zenodo DOI"],
    href: "https://biotools-suite.vercel.app/",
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

interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  images: string[];
  href?: string;
  linkLabel?: string;
}

const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "class-representative",
    title: "Class Representative (2024 – 2026)",
    detail:
      "Served as Class Representative for 2 years at Amity University, Noida.",
    images: [],
  },
  {
    id: "udemy-docking-md",
    title: "Molecular Docking & MD Simulation Certification (July 2026)",
    detail:
      "Completed specialized bioinformatics training on molecular docking and molecular dynamics simulation on Udemy.",
    images: [],
    href: "https://www.udemy.com/share/105vCm3@pjRMhJdLwJZgwFpRtUiL4llWAl89BKzvKuJv0HuO9QghynofP0sbq7UOrjX2VI1UzA==/",
    linkLabel: "Course Link",
  },
  {
    id: "csir-iitr-internship",
    title: "CSIR–IITR Summer Research Internship (2026)",
    detail:
      'Completed summer research internship under Dr. S. Anbumani on "In Silico Screening and Molecular Validation Techniques of Potential Neurotoxic Compounds using Zebrafish (Danio rerio) Model".',
    images: [],
    href: "https://iitr.res.in/En/StaffDetail.aspx?id=142",
    linkLabel: "CSIR–IITR Supervisor",
  },
  {
    id: "acai-poster-2026",
    title: "Model & Poster Presentation — ACAI (March 2026)",
    detail:
      'Presented "A Unified Full-Stack Ecosystem for Academic Automation and LLM-Driven Student Support" at Amity Centre for Artificial Intelligence (ACAI).',
    images: [],
    href: "https://www.amity.edu/noida/acai/gallery.aspx",
    linkLabel: "ACAI Gallery",
  },
  {
    id: "iit-delhi-crispr-2026",
    title: "CRISPR & Gene Editing Workshop — IIT Delhi (Mar 2026)",
    detail:
      "Completed hands-on workshop on CRISPR and genome editing technologies at IIT Delhi.",
    images: [],
  },
  {
    id: "acai-ai-science-2026",
    title: "AI for Science & Social Good — ACAI (Jan 2026)",
    detail:
      "Participated in the 2-day India-AI Impact Summit 2026 pre-summit workshop organized by Amity Centre for Artificial Intelligence.",
    images: [],
    href: "https://www.amity.edu/noida/acai/gallery.aspx",
    linkLabel: "ACAI Gallery",
  },
  {
    id: "neurogati-iitm-2026",
    title: "Brain Modeling Workshop — Neurogati, IIT Madras (Dec 2025)",
    detail:
      "Attended computational brain modeling workshop organized by Neurogati (IIT Madras).",
    images: [],
    href: "https://www.linkedin.com/company/neurogati/posts/?feedView=all",
    linkLabel: "Neurogati",
  },
  {
    id: "think-ai-2026",
    title: "Hybrid CNN–Transformer–Graph Workshop — Think(AI) (Nov 2025)",
    detail:
      "1-day hands-on workshop on hybrid architectures for Alzheimer's & breast cancer detection and agentic multi-agent systems.",
    images: [],
  },
  {
    id: "ibro-aprc-2025",
    title: "IBRO-APRC 5-Day Workshop Volunteer (Nov 2025)",
    detail:
      "Volunteered and contributed to the 5-day International Brain Research Organization (IBRO)-APRC workshop organized by AINN, Amity University.",
    images: [],
    href: "https://www.helpbiotech.co.in/2025/07/aprc-workshop-on-neuro-pharmaco.html",
    linkLabel: "Workshop Notice",
  },
  {
    id: "ianr-srs-2025",
    title: "17th Annual IANR & 7th SRS Conference (Oct 2025)",
    detail:
      'Attended the joint International Association of Neurorestoratology & Society of Regenerative Sciences conference ("From Innovation to Intervention") in New Delhi, including Youth Forum & Pediatric Neurorestoratology sessions.',
    images: [],
    href: "https://businessnewsmatrix.com/news/17th-ianr-and-7th-srs-annual-conferences-kick-off-in-delhi-focus-on-integrating-cellular-therapies-in-national-health-programs",
    linkLabel: "Conference Coverage",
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

const isDev = import.meta.env.DEV;

const Index = () => {
  const [imgError, setImgError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [managePhotos, setManagePhotos] = useState(false);

  useEffect(() => {
    if (!cvOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCvOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cvOpen]);
  const [savedPhotos, setSavedPhotos] = useState<Record<string, string[]>>(
    achievementImagesManifest as Record<string, string[]>
  );
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [galleryState, setGalleryState] = useState<{
    title: string;
    images: string[];
    index: number;
  } | null>(null);

  const handleUploadPhotos = async (
    achievementId: string,
    files: FileList | null
  ) => {
    if (!files || files.length === 0) return;
    setUploadingId(achievementId);
    try {
      for (const file of Array.from(files)) {
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result ?? ""));
          reader.readAsDataURL(file);
        });
        if (!dataUrl) continue;
        const res = await fetch("/__upload-achievement-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            achievementId,
            fileName: file.name,
            dataUrl,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.manifest) {
            setSavedPhotos(data.manifest);
          }
        }
      }
    } finally {
      setUploadingId(null);
    }
  };

  const handleClearPhotos = async (achievementId: string) => {
    const res = await fetch("/__clear-achievement-images", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ achievementId }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.manifest) {
        setSavedPhotos(data.manifest);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] selection:bg-[#E8F0EC] selection:text-[#174D3A]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E5E2DC] bg-[#FAF9F6]/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-12">
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-sm font-bold tracking-[0.08em] text-[#111111] uppercase"
          >
            <img
              src="/images/sagar-logo.png"
              alt="Sagar logo"
              className="h-6 w-auto object-contain"
            />
            <span>SAGAR YADAV</span>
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

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-[#E5E2DC] bg-[#F2EAE0]"
      >
        <HeroBackgroundArt />
        <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center gap-8 px-6 py-12 sm:px-10 md:block md:h-[540px] lg:px-12">
          {/* Headshot — GPU transform only (zero layout snap) */}
          <div
            style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            className={`flex shrink-0 flex-col items-center transition-transform duration-700 will-change-transform md:origin-top-left md:absolute md:top-1/2 md:left-10 lg:left-12 ${
              cvOpen
                ? "scale-75 md:-translate-y-[235px] md:scale-[0.44]"
                : "scale-100 md:-translate-y-1/2 md:scale-100"
            }`}
          >
            <div className="flex h-52 w-52 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white shadow-md sm:h-[272px] sm:w-[272px]">
              {!imgError ? (
                <img
                  src="/headshot.jpg"
                  alt="Sagar Yadav"
                  width={272}
                  height={272}
                  onError={() => setImgError(true)}
                  className="h-full w-full scale-[1.12] object-cover object-center"
                />
              ) : (
                <span
                  aria-label="Sagar Yadav initials"
                  className="flex h-full w-full items-center justify-center bg-[#E8F0EC] text-5xl font-semibold tracking-tight text-[#174D3A]"
                >
                  SY
                </span>
              )}
            </div>
          </div>

          {/* Intro Text — GPU transform only (glides smoothly below headshot) */}
          <div
            style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            className={`w-full max-w-[540px] text-left transition-transform duration-700 will-change-transform md:origin-top-left md:absolute md:top-1/2 md:left-0 ${
              cvOpen
                ? "md:translate-x-10 md:-translate-y-[95px] md:scale-[0.9] lg:translate-x-12"
                : "md:translate-x-[calc(min(100vw,1280px)-580px)] md:-translate-y-1/2 md:scale-100 lg:translate-x-[calc(min(100vw,1280px)-588px)]"
            }`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-[52px]">
                Sagar Yadav
              </h1>
              <div
                className="flex items-center -space-x-1.5"
                aria-label="Affiliated institutions"
              >
                {AFFILIATIONS.map((inst) => (
                  <img
                    key={inst.name}
                    src={inst.src}
                    alt={inst.name}
                    title={inst.name}
                    className="h-7 w-7 object-contain drop-shadow-sm transition-transform duration-200 hover:z-10 hover:scale-110 sm:h-8 sm:w-8"
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 text-[18px] font-medium leading-[1.45] tracking-[-0.01em] text-[#111111] sm:text-[21px]">
              Exploring the intersection of neuroscience, biology and artificial
              intelligence.
            </p>
            <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#444444]">
              Neuroscience undergraduate at Amity University, Noida, working
              across wet-lab Zebrafish (<em>Danio rerio</em>) neurobehavioral
              models, computational structural biology, and open-source
              bioinformatics. Focused on lncRNA–protein interactions in
              neurodevelopmental disorders and building browser-native drug
              discovery tools.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a
                href="#research"
                onClick={() => setCvOpen(false)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#174D3A] hover:decoration-[#174D3A]"
              >
                <span>View my research</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setCvOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#174D3A] hover:decoration-[#174D3A]"
              >
                <Download className="h-4 w-4 text-[#174D3A]" aria-hidden="true" />
                <span>{cvOpen ? "Close CV" : "Download CV"}</span>
              </button>
              <a
                href="#contact"
                onClick={() => setCvOpen(false)}
                className="inline-flex items-center text-sm font-medium text-[#111111] underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#174D3A] hover:decoration-[#174D3A]"
              >
                Contact me
              </a>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">

        {/* 01 — ABOUT ME */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading num="01" title="About Me" id="about-heading" />
          <Reveal>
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
          </Reveal>
        </section>

        {/* 02 — EDUCATION */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading num="02" title="Education" id="education-heading" />
          <Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-xl border border-[#E5E2DC] bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E2DC] bg-white p-1">
                    <img
                      src={edu.logo}
                      alt={edu.logoAlt}
                      className="h-full w-full object-contain"
                    />
                  </div>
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
          </Reveal>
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
          <Reveal>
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
          </Reveal>
        </section>

        {/* 04 — EXPERIENCE */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading num="04" title="Experience" id="experience-heading" />
          <Reveal>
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
          </Reveal>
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
          <Reveal>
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
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-1 text-[12px] font-medium text-[#111111]"
                      >
                        <SkillLogo name={skill} />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          </Reveal>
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
          <Reveal>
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
          </Reveal>
        </section>

        {/* 07 — ACHIEVEMENTS & ACTIVITIES */}
        <section
          id="achievements"
          aria-labelledby="achievements-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#174D3A]">
                07
              </span>
              <span className="text-[#CFCBC2]" aria-hidden="true">
                —
              </span>
              <h2
                id="achievements-heading"
                className="text-[15px] font-bold tracking-[0.06em] text-[#111111] uppercase"
              >
                Achievements &amp; Activities
              </h2>
            </div>

            {isDev && (
              <button
                type="button"
                onClick={() => setManagePhotos((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  managePhotos
                    ? "border-[#174D3A] bg-[#E8F0EC] text-[#174D3A]"
                    : "border-[#E5E2DC] bg-white text-[#555555] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{managePhotos ? "Done Uploading" : "Add Certificates / Photos"}</span>
              </button>
            )}
          </div>

          <Reveal>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item) => {
              const allImages = [
                ...item.images,
                ...(savedPhotos[item.id] ?? []),
              ];
              const hasImages = allImages.length > 0;
              return (
                <div
                  key={item.id}
                  className="flex items-stretch justify-between gap-3 rounded-xl border border-[#E5E2DC] bg-white p-4"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-2.5">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[13.5px] font-semibold text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-[1.55] text-[#555555]">
                        {item.detail}
                      </p>
                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#174D3A] transition-colors hover:text-[#111111]"
                        >
                          <span>{item.linkLabel ?? "View Reference"}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  {(hasImages || managePhotos) && (
                    <div className="flex w-24 shrink-0 flex-col items-end justify-between gap-1.5 sm:w-28">
                      {hasImages && (
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryState({
                              title: item.title,
                              images: allImages,
                              index: 0,
                            })
                          }
                          className="group relative h-20 w-full overflow-hidden rounded-lg border border-[#E5E2DC] bg-[#F4F2ED]"
                          aria-label={`Open ${item.title} gallery (${allImages.length} images)`}
                        >
                          <img
                            src={allImages[0]}
                            alt={`${item.title} certificate`}
                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                          />
                          {allImages.length > 1 && (
                            <span className="absolute right-1 bottom-1 inline-flex items-center gap-0.5 rounded bg-[#111111]/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                              <Images className="h-2.5 w-2.5" />
                              {allImages.length}
                            </span>
                          )}
                        </button>
                      )}

                      {isDev && managePhotos && (
                        <div className="flex w-full items-center justify-end gap-1">
                          <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-md border border-dashed border-[#174D3A]/40 bg-[#E8F0EC]/60 px-2 py-1 text-[11px] font-medium text-[#174D3A] hover:bg-[#E8F0EC]">
                            <Upload className="h-3 w-3" />
                            <span>
                              {uploadingId === item.id
                                ? "Saving..."
                                : hasImages
                                  ? "+ More"
                                  : "Upload"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              className="sr-only"
                              onChange={(e) => {
                                handleUploadPhotos(item.id, e.target.files);
                                e.target.value = "";
                              }}
                            />
                          </label>
                          {(savedPhotos[item.id]?.length ?? 0) > 0 && (
                            <button
                              type="button"
                              onClick={() => handleClearPhotos(item.id)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#E5E2DC] bg-white text-[#555555] hover:border-red-300 hover:text-red-600"
                              aria-label={`Clear uploaded photos for ${item.title}`}
                              title="Clear uploaded photos"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          </Reveal>
        </section>

        {/* 08 — CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-20 border-t border-[#E5E2DC] py-12"
        >
          <SectionHeading num="08" title="Contact" id="contact-heading" />
          <Reveal>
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
          </Reveal>
        </section>

        {/* Subtle Footer CTA Banner */}
        <section
          aria-label="Portfolio build service"
          className="border-t border-[#E5E2DC] py-10"
        >
          <div className="flex flex-col justify-between gap-5 rounded-xl border border-[#E5E2DC] bg-white px-6 py-5 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="text-[14.5px] font-semibold tracking-tight text-[#111111]">
                Want a portfolio like this?
              </p>
              <p className="mt-1 text-[13px] leading-[1.6] text-[#555555]">
                Get an interactive, mobile-ready personal portfolio with built-in
                PDF CV export live in 24–48 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:shrink-0">
              <Link
                to="/build"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#174D3A] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#111111]"
              >
                <span>View Plans &amp; Pricing</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#555555]">
                <a
                  href={buildWhatsAppUrl(
                    "Hi Sagar! I saw your portfolio and would like to know more about getting one built."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#E5E2DC] underline-offset-4 transition-colors hover:text-[#174D3A] hover:decoration-[#174D3A]"
                >
                  WhatsApp
                </a>
                <span className="text-[#CFCBC2]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={buildServiceMailtoUrl(
                    "Portfolio Build Inquiry",
                    "Hi Sagar,\n\nI saw your portfolio on webwithsagar.in and I'm interested in getting one built for myself.\n"
                  )}
                  className="underline decoration-[#E5E2DC] underline-offset-4 transition-colors hover:text-[#174D3A] hover:decoration-[#174D3A]"
                >
                  Email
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

      {/* Borderless Slide-Over CV Viewer */}
      <aside
        aria-label="Curriculum Vitae Viewer"
        aria-hidden={!cvOpen}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
        className={`fixed top-16 right-0 bottom-0 z-40 w-full border-0 bg-white shadow-2xl transition-transform duration-700 will-change-transform md:w-[54vw] lg:w-[52vw] ${
          cvOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="absolute top-3 right-4 z-10 flex items-center gap-2 sm:right-5">
          <a
            href="/Sagar-Yadav-CV.pdf"
            download="Sagar-Yadav-CV.pdf"
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#111111]/85 px-3 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-[#174D3A]"
            title="Download CV PDF"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save PDF</span>
          </a>
          <button
            type="button"
            onClick={() => setCvOpen(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111111]/85 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-[#111111]"
            aria-label="Close CV viewer"
            title="Close (Esc)"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Crisp native-scrollable CV on smartphones */}
        <div className="h-full w-full overflow-y-auto overscroll-contain md:hidden">
          <MobileCVView />
        </div>

        {/* Full PDF viewer on tablet & desktop */}
        <iframe
          src="/Sagar-Yadav-CV.pdf#toolbar=0&navpanes=0"
          title="Sagar Yadav — Curriculum Vitae"
          className="hidden h-full w-full border-0 md:block"
        />
      </aside>

      {galleryState && (
        <AchievementGallery
          title={galleryState.title}
          images={galleryState.images}
          currentIndex={galleryState.index}
          onClose={() => setGalleryState(null)}
          onChangeIndex={(index) =>
            setGalleryState((prev) => (prev ? { ...prev, index } : null))
          }
        />
      )}
    </div>
  );
};

export default Index;
