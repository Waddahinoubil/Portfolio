function Projects() {
  const [selectedProject, setSelectedProject] = React.useState(null);

  const projects = [
    {
      title: "Ozonation Project",
      company: "Ville de Montréal",
      description:
        "Configuration d’un système DCS ABB 800xA pour le traitement d’eau par ozonation.",
      technologies: ["ABB 800xA", "DCS", "Contrôle Process"],
      image: "images/ozonation.jpg",
      details:
        "Projet clé en automatisation du traitement de l’eau, avec focus sur la fiabilité et la réduction des coûts d’exploitation.",
    },
    {
      title: "Modernization of Wastewater Plant",
      company: "Ville de Montréal",
      description:
        "Migration d’un système DCS ABB MOD300 vers 800xA pour modernisation et fiabilité accrue.",
      technologies: ["ABB 800xA", "MOD300", "Migration"],
      image: "images/wastewater.jpg",
      details:
        "Migration d’un système critique pour assurer la continuité de service, modernisation de l’interface opérateur et compatibilité OPC.",
    },
    {
      title: "GM-POSCO Project",
      company: "GM-POSCO",
      description:
        "Étude électrique et instrumentation P&ID pour la production de batteries électriques.",
      technologies: ["Électricité", "Instrumentation", "P&ID"],
      image: "images/gmposco.jpg",
      details:
        "Études détaillées des schémas électriques et instrumentation, garantissant la sécurité et l’efficacité énergétique.",
    },
    {
      title: "Cement Plant Modernization",
      company: "Cimenterie",
      description:
        "Modernisation du système d’homogénéisation du ciment avec Siemens TIA Portal.",
      technologies: ["Siemens TIA Portal", "Automatisation", "SCADA"],
      image: "images/cement.jpg",
      details:
        "Optimisation du process cimentier, amélioration des séquences automates et intégration SCADA.",
    },
    {
      title: "Train Maintenance Automation",
      company: "Transport",
      description:
        "Automatisation d’un système de maintenance des trains électriques via Siemens TIA Portal.",
      technologies: ["Siemens TIA Portal", "Maintenance", "Automatisation"],
      image: "images/train.jpg",
      details:
        "Développement d’un système automatisé innovant pour la maintenance proactive des trains électriques.",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-[var(--secondary-color)]"
      data-name="projects"
      data-file="components/Projects.js"
    >
      <div className="container mx-auto px-6">
        <h2 className="section-title">Projets</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="group relative card hover:shadow-xl transition overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(proj)}
            >
              {/* Project Image */}
              <div className="h-48 w-full overflow-hidden rounded-lg mb-4">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="h-full w-full object-cover transform group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Shine overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-1">
                {proj.title}
              </h3>
              <p className="text-sm text-[var(--primary-color)] mb-2">
                {proj.company}
              </p>
              <p className="text-[var(--text-secondary)] text-sm mb-4">
                {proj.description}
              </p>

              {/* Tech badges */}
              <div className="flex flex-wrap gap-2">
                {proj.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-white border border-[var(--border-color)] text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 relative shadow-lg">
            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
            >
              ✕
            </button>

            {/* Modal Image */}
            <div className="h-64 w-full overflow-hidden rounded-lg mb-4">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Modal Content */}
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
              {selectedProject.title}
            </h3>
            <p className="text-[var(--primary-color)] font-medium mb-2">
              {selectedProject.company}
            </p>
            <p className="text-[var(--text-secondary)] mb-4">
              {selectedProject.details}
            </p>

            <div className="flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-[var(--secondary-color)] text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
