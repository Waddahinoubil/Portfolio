function Skills() {
  const skills = [
    {
      title: "Automatisation & Contrôle",
      description:
        "Conception, programmation et maintenance de systèmes automatisés et DCS.",
      icon: "lucide-cpu",
      tools: [
        "Analyse des besoins d'automatisation",
        "Programmation PLC (Siemens, ABB Step 7, TIA Portal)",
        "Maintenance de systèmes automatisés",
        "IHM : conception et migration graphique",
        "DCS ABB : MOD300 et 800xA",
      ],
    },
    {
      title: "Instrumentation & Électrotechnique",
      description:
        "Mise en service, configuration et maintenance d’instruments et systèmes électriques.",
      icon: "lucide-activity",
      tools: [
        "Configuration des instruments de mesure",
        "Connaissances en asservissements",
        "Conception des schémas électriques",
        "Réseaux électriques (HT/BT)",
        "Assistance technique",
      ],
    },
    {
      title: "Programmation & Langages",
      description:
        "Programmation et modélisation pour automatisation et analyse de données.",
      icon: "lucide-code",
      tools: ["C++", "Python", "Grafcet", "Ladder (LAD)", "STL"],
    },
    {
      title: "Logiciels & Outils",
      description:
        "Logiciels spécialisés en conception, instrumentation et automatisation.",
      icon: "lucide-wrench",
      tools: [
        "Autocad Electrical",
        "SolidWorks",
        "BlueBeam",
        "WinCC Flexible",
        "Tableaux de bord KPI",
      ],
    },
    {
      title: "Méthodologies & Communication",
      description:
        "Approche projet, coordination interdisciplinaire et amélioration continue.",
      icon: "lucide-users",
      tools: [
        "Analyse fonctionnelle et cahier des charges",
        "Audit technique et validation FAT",
        "Coordination multi-disciplines",
        "Optimisation et amélioration continue",
      ],
    },
    {
      title: "Langues",
      description: "Communication professionnelle et rédaction technique.",
      icon: "lucide-languages",
      tools: ["Français : Avancé", "Anglais : Avancé"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Compétences & Outils</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="relative p-6 bg-[var(--secondary-color)] rounded-xl border border-[var(--border-color)] 
                         shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 group overflow-hidden"
            >
              {/* Effet Shine */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                              -translate-x-full group-hover:translate-x-full transition-transform duration-700"
              ></div>

              {/* Icône Lucide */}
              <div className="mb-4">
                <i
                  className={`${skill.icon} text-[var(--primary-color)] text-3xl`}
                ></i>
              </div>

              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                {skill.title}
              </h3>
              <p className="text-[var(--text-secondary)] text-sm mb-4">
                {skill.description}
              </p>

              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                {skill.tools.map((tool, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[var(--primary-color)] font-bold">
                      •
                    </span>
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
