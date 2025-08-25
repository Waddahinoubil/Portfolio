function Header() {
  try {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    
    const scrollToSection = (sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setIsMenuOpen(false);
    };

    return (
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-[var(--border-color)]" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-gradient">
            Nour El Houda Belkacemi
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
              Accueil
            </button>
            <button onClick={() => scrollToSection('about')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
              À Propos
            </button>
            <button onClick={() => scrollToSection('skills')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
              Compétences
            </button>
            <button onClick={() => scrollToSection('experience')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
              Expérience
            </button>
            <button onClick={() => scrollToSection('projects')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
              Projets
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
              Contact
            </button>
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            <div className="icon-menu text-xl text-[var(--text-primary)]"></div>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-[var(--border-color)]">
            <nav className="flex flex-col p-4 space-y-2">
              <button onClick={() => scrollToSection('home')} className="text-left py-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)]">
                Accueil
              </button>
              <button onClick={() => scrollToSection('about')} className="text-left py-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)]">
                À Propos
              </button>
              <button onClick={() => scrollToSection('skills')} className="text-left py-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)]">
                Compétences
              </button>
              <button onClick={() => scrollToSection('experience')} className="text-left py-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)]">
                Expérience
              </button>
              <button onClick={() => scrollToSection('projects')} className="text-left py-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)]">
                Projets
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)]">
                Contact
              </button>
            </nav>
          </div>
        )}
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}