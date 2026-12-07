export function MobileCVView() {
  return (
    <div className="mx-auto max-w-xl bg-white px-5 pt-14 pb-10 text-[#111111]">
      <header className="border-b-2 border-[#174D3A] pb-3.5">
        <h2 className="text-2xl font-bold tracking-tight text-[#111111]">
          Sagar Yadav
        </h2>
        <p className="mt-1 text-xs font-semibold text-[#174D3A]">
          Neuroscience Undergraduate · Computational Structural Biology
          Researcher · Scientific Software Developer
        </p>
        <p className="mt-2 text-[11.5px] leading-relaxed text-[#555555]">
          Noida / Lucknow, India · sagaryadav1062@gmail.com ·
          sagar.yadav6@s.amity.edu · webwithsagar.in · ORCID: 0009-0009-0994-7886
        </p>
      </header>

      <div className="mt-4 space-y-5 text-[12.5px] leading-relaxed text-[#333333]">
        <section>
          <h3 className="border-b border-[#E5E2DC] pb-1 text-[11px] font-bold tracking-wider text-[#174D3A] uppercase">
            Research Summary
          </h3>
          <p className="mt-2">
            Neuroscience undergraduate at the Amity Institute of Neuropsychology
            &amp; Neurosciences (AINN), Amity University, Noida, exploring the
            intersection of neuroscience, biology, and artificial intelligence.
            Research spans wet-lab <em>Danio rerio</em> neurobehavioral and
            ecotoxicology models, computational structural biology (lncRNA–protein
            interactions, batch molecular docking, molecular dynamics), and
            open-source browser-native bioinformatics software.
          </p>
        </section>

        <section>
          <h3 className="border-b border-[#E5E2DC] pb-1 text-[11px] font-bold tracking-wider text-[#174D3A] uppercase">
            Education
          </h3>
          <div className="mt-2 space-y-2.5">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#111111]">
                  Amity University, Noida
                </span>
                <span className="text-[11px] font-semibold text-[#174D3A]">
                  Sep 2024 – Sep 2028
                </span>
              </div>
              <p className="text-[#555555]">
                Bachelor of Science (BS), Neuroscience · AINN
              </p>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#111111]">
                  City Montessori School, Lucknow
                </span>
                <span className="text-[11px] font-semibold text-[#174D3A]">
                  Apr 2010 – Apr 2022
                </span>
              </div>
              <p className="text-[#555555]">Primary &amp; Secondary Education</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="border-b border-[#E5E2DC] pb-1 text-[11px] font-bold tracking-wider text-[#174D3A] uppercase">
            Research &amp; Laboratory Experience
          </h3>
          <div className="mt-2 space-y-3">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#111111]">
                  Undergraduate Zebrafish Lab Researcher
                </span>
                <span className="text-[11px] font-semibold text-[#174D3A]">
                  1.5 Years
                </span>
              </div>
              <p className="text-[11.5px] italic text-[#555555]">
                AINN, Amity University, Noida
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-4">
                <li>
                  Investigate behavioral changes and neurodevelopmental
                  phenotypes in <em>Danio rerio</em> larval and ASD models.
                </li>
                <li>
                  Dedicated 9 months to in-silico drug screening and molecular
                  docking for neurodevelopmental and psychiatric targets.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#111111]">
                  Summer Research Intern (Ecotoxicology)
                </span>
                <span className="text-[11px] font-semibold text-[#174D3A]">
                  2 Months · 2026
                </span>
              </div>
              <p className="text-[11.5px] italic text-[#555555]">
                CSIR–IITR, Lucknow · Supervisor: Dr. S. Anbumani
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-4">
                <li>
                  In Silico Screening and Molecular Validation Techniques of
                  Potential Neurotoxic Compounds using Zebrafish Model.
                </li>
                <li>
                  Wet-lab training in non-invasive fin-clipping gDNA isolation,
                  qPCR, and agarose gel electrophoresis.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#111111]">
                  Founder &amp; Lead Developer — BooffIn &amp; BRINGE
                </span>
                <span className="text-[11px] font-semibold text-[#174D3A]">
                  2026 – Present
                </span>
              </div>
              <ul className="mt-1 list-disc pl-4">
                <li>
                  Research-focused social networking platform and automated daily
                  scientific literature digest (letsbooffin.com).
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h3 className="border-b border-[#E5E2DC] pb-1 text-[11px] font-bold tracking-wider text-[#174D3A] uppercase">
            Research &amp; Open-Source Projects
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-4">
            <li>
              <strong>BioTools Suite</strong> (biotools-suite.vercel.app · DOI:
              10.5281/zenodo.22675217): Browser-native CADD docking &amp;
              transcriptomics platform.
            </li>
            <li>
              <strong>lncRNA–ASD &amp; Schizophrenia Drug Screening:</strong>{" "}
              lncRNA–protein interactions and batch FDA drug docking across
              human developmental stages.
            </li>
            <li>
              <strong>Deep Learning Zebrafish Behavioral Study:</strong> CNN
              computer-vision quantification of <em>Danio rerio</em> behavior.
            </li>
          </ul>
        </section>

        <section>
          <h3 className="border-b border-[#E5E2DC] pb-1 text-[11px] font-bold tracking-wider text-[#174D3A] uppercase">
            Technical &amp; Laboratory Skills
          </h3>
          <div className="mt-2 space-y-1.5">
            <p>
              <strong>Wet-Lab:</strong> Zebrafish husbandry, larval &amp; ASD
              assays, fin-clipping, gDNA isolation, qPCR, gel electrophoresis.
            </p>
            <p>
              <strong>In-Silico &amp; RNA:</strong> AutoDock Vina, H-DOCK,
              GROMACS, PyMOL, 3Dmol.js, AlphaFold, OpenBabel, SwissADME,
              Cytoscape, catRAPIDomics, RNAcomposer, RNAfold, Clustal Omega.
            </p>
            <p>
              <strong>Code &amp; AI:</strong> Python, JavaScript / HTML, CNN
              Computer Vision, Linux, Supabase, Git &amp; Vercel.
            </p>
          </div>
        </section>

        <section>
          <h3 className="border-b border-[#E5E2DC] pb-1 text-[11px] font-bold tracking-wider text-[#174D3A] uppercase">
            Leadership, Conferences &amp; Workshops
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>Class Representative (2024 – 2026) · Amity University</li>
            <li>Molecular Docking &amp; MD Simulation Certification (July 2026)</li>
            <li>ACAI Model &amp; Poster Presentation (Mar 2026)</li>
            <li>CRISPR &amp; Gene Editing Workshop — IIT Delhi (Mar 2026)</li>
            <li>AI for Science &amp; Social Good — ACAI (Jan 2026)</li>
            <li>Brain Modeling Workshop — Neurogati, IIT Madras (Dec 2025)</li>
            <li>Hybrid CNN–Transformer–Graph Workshop — Think(AI) (Nov 2025)</li>
            <li>IBRO-APRC 5-Day Workshop Volunteer (Nov 2025)</li>
            <li>17th Annual IANR &amp; 7th Annual SRS Conference (Oct 2025)</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
