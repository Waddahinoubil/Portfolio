function Hero() {
  try {
    return (
      <section id="home" className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-20" data-name="hero" data-file="components/Hero.js">
        <div className="container mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-[var(--text-primary)] leading-tight">
                Nour El Houda <span className="text-gradient">Belkacemi</span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-[var(--text-secondary)] font-light">
                Ingénieur en Automatisation
              </h2>
              <div className="flex items-center space-x-2 text-[var(--text-secondary)]">
                <div className="icon-map-pin text-lg"></div>
                <span>Montréal, Québec</span>
              </div>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-lg">
                Professionelle en automatisation industrielle, 
                instrumentation et contrôle. Membre OIQ avec expérience en systèmes DCS et programmation PLC.
              </p>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary"
                >
                  Me Contacter
                </button>
                <button 
                  onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                  className="btn-secondary"
                >
                  Voir les Projets
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-white rounded-full shadow-2xl flex items-center justify-center">
                <div className="w-72 h-72 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-full flex items-center justify-center">
                  <div className="icon-cpu text-8xl text-white"></div>
                </div>
              </div>
              {/* Floating Icons */}
              <div className="absolute top-12 -right-4 w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center">
                <div className="icon-settings text-2xl text-[var(--primary-color)]"></div>
              </div>
              <div className="absolute bottom-12 -left-4 w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center">
                <div className="icon-zap text-2xl text-[var(--accent-color)]"></div>
              </div>
              <div className="absolute top-1/2 -right-8 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
                <div className="icon-cog text-lg text-[var(--primary-color)]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}