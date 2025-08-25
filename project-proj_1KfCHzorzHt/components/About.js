function About() {
  try {
    return (
      <section
        id="about"
        className="py-20 bg-white"
        data-name="about"
        data-file="components/About.js"
      >
        <div className="container mx-auto px-6">
          <h2 className="section-title">À Propos</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                Ingénieure spécialisée en automatisation industrielle basée à
                Montréal, je transforme les processus industriels complexes en
                systèmes efficaces et intelligents. Mon expertise couvre
                l'instrumentation, le contrôle et les systèmes DCS.
              </p>

              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                Diplômée en électrotechnique de l'École Polytechnique d'Alger et
                titulaire d'une maîtrise en génie de la production automatisée
                de l'ÉTS. Membre de l'OIQ avec expérience en modernisation de
                stations d'épuration et systèmes de contrôle industriels.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-[var(--secondary-color)] rounded-lg">
                  <div className="text-3xl font-bold text-[var(--primary-color)]">
                    3+
                  </div>
                  <div className="text-[var(--text-secondary)]">
                    Années d'Expérience
                  </div>
                </div>
                <div className="text-center p-4 bg-[var(--secondary-color)] rounded-lg">
                  <div className="text-3xl font-bold text-[var(--primary-color)]">
                    OIQ
                  </div>
                  <div className="text-[var(--text-secondary)]">
                    Membre Actif
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">
                Compétences Principales
              </h3>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                    <div className="icon-check text-white text-sm"></div>
                  </div>
                  <span className="text-[var(--text-secondary)]">
                    Programmation PLC (Siemens S7, ABB DCS)
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                    <div className="icon-check text-white text-sm"></div>
                  </div>
                  <span className="text-[var(--text-secondary)]">
                    Systèmes DCS (ABB MOD300, 800xA)
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                    <div className="icon-check text-white text-sm"></div>
                  </div>
                  <span className="text-[var(--text-secondary)]">
                    Protocoles industriels (Modbus, Ethernet/IP)
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                    <div className="icon-check text-white text-sm"></div>
                  </div>
                  <span className="text-[var(--text-secondary)]">
                    Instrumentation et configuration IHM
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                    <div className="icon-check text-white text-sm"></div>
                  </div>
                  <span className="text-[var(--text-secondary)]">
                    Conception schémas électriques (AutoCAD)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error("About component error:", error);
    return null;
  }
}
