function Experience() {
  try {
    const experiences = [
      {
        role: "Assistante ingénieur système",
        company: "Ville de Montréal",
        period: "2024",
        location: "Montréal, QC",
        summary:
          "Participation à la configuration/migration DCS ABB 800xA (ozonation), normalisation des écrans IHM et intégration MOD300 ↔ 800xA.",
        highlights: [
          "Configuration et tests DCS ABB 800xA",
          "Harmonisation des standards graphiques IHM",
          "Validation de communication OPC / MOD300",
        ],
        tech: ["ABB 800xA", "MOD300", "OPC", "IHM"],
      },
      {
        role: "Assistante en consultation projets",
        company: "HATCH Ltd",
        period: "2023 – 2024",
        location: "Montréal, QC",
        summary:
          "Contribution sur projets d’automatisation industrielle (PLC/DCS), documentation technique, P&ID et coordination multi-disciplinaire.",
        highlights: [
          "Mise à jour de P&ID et listes d’instruments",
          "Support FAT/SAT et QA documentaire",
          "Coordination avec électricité/mécanique",
        ],
        tech: ["Siemens", "Rockwell", "AutoCAD Electrical", "P&ID"],
      },
      {
        role: "Ingénieure I&C (Instrumentation & Contrôle)",
        company: "SEGITEC",
        period: "2021 – 2022",
        location: "Constantine, DZ",
        summary:
          "Programmation et mise en service de systèmes d’instrumentation/contrôle, dépannage et amélioration de fiabilité process.",
        highlights: [
          "Mise en service PLC & IHM",
          "Rédaction de procédures et manuels",
          "Optimisation des alarmes & séquences",
        ],
        tech: ["PLC", "SCADA", "Grafcet", "Ladder"],
      },
    ];

    return (
      <section
        id="experience"
        className="py-20 bg-white"
        data-name="experience"
        data-file="components/Experience.js"
      >
        <div className="container mx-auto px-6">
          <h2 className="section-title">Expérience</h2>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-[var(--border-color)]"></div>

            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative md:grid md:grid-cols-2 md:gap-10 items-stretch"
                >
                  {/* dot */}
                  <div
                    className={`absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 w-3 h-3 rounded-full bg-[var(--primary-color)] shadow ring-4 ring-blue-100`}
                  ></div>

                  {/* Card */}
                  <div
                    className={`md:col-span-1 ${
                      idx % 2 === 0 ? "md:order-1" : "md:order-2 md:col-start-2"
                    }`}
                  >
                    <div className="group relative card border border-[var(--border-color)] hover:border-transparent transition">
                      {/* Shine overlay on hover */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>

                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                            {exp.role}
                          </h3>
                          <p className="text-[var(--primary-color)] font-medium">
                            {exp.company}
                          </p>
                          <p className="text-sm text-[var(--text-secondary)]">
                            {exp.period} • {exp.location}
                          </p>
                        </div>
                        <div className="shrink-0 px-2 py-1 rounded-md bg-[var(--secondary-color)] text-[var(--text-secondary)] text-xs">
                          {exp.tech.slice(0, 1).join("")}
                        </div>
                      </div>

                      <p className="mt-4 text-[var(--text-secondary)]">
                        {exp.summary}
                      </p>

                      {/* Tech pills */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.tech.map((t, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full bg-[var(--secondary-color)] text-xs text-[var(--text-primary)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Expandable highlights */}
                      <details className="mt-4 group/open">
                        <summary className="cursor-pointer select-none text-sm text-[var(--primary-color)] hover:underline">
                          Détails & réalisations
                        </summary>
                        <ul className="mt-3 list-disc list-inside text-sm text-[var(--text-secondary)] space-y-1">
                          {exp.highlights.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      </details>
                    </div>
                  </div>

                  {/* Spacer column to keep alternation balanced on desktop */}
                  <div
                    className={`hidden md:block ${
                      idx % 2 === 0 ? "md:order-2" : "md:order-1"
                    }`}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error("Experience component error:", error);
    return null;
  }
}
