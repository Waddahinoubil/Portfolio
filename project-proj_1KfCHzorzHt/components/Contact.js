function Contact() {
  try {
    return (
      <section
        id="contact"
        className="py-20 bg-[var(--secondary-color)]"
        data-name="contact"
        data-file="components/Contact.js"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="section-title">Contactez-moi</h2>
          <p className="text-[var(--text-secondary)] mb-12 max-w-2xl mx-auto">
            N’hésitez pas à me joindre directement par téléphone, WhatsApp,
            email ou LinkedIn. Je serai ravie de discuter de vos projets en
            automatisation et ingénierie.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Phone */}
            <a
              href="tel:15146773344"
              className="card group hover:shadow-xl transition relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-[var(--primary-color)] rounded-full flex items-center justify-center mb-4">
                  <div className="icon-phone text-2xl text-white"></div>
                </div>
                <h4 className="font-semibold text-[var(--text-primary)]">
                  Téléphone
                </h4>
                <p className="text-[var(--text-secondary)] mt-1">
                  +1 514-677-3344
                </p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/15146773344"
              target="_blank"
              rel="noopener noreferrer"
              className="card group hover:shadow-xl transition relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mb-4">
                  <div className="icon-message-circle text-2xl text-white"></div>
                </div>
                <h4 className="font-semibold text-[var(--text-primary)]">
                  WhatsApp
                </h4>
                <p className="text-[var(--text-secondary)] mt-1">
                  +1 514-677-3344
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:nourbelkacemi2022@gmail.com"
              className="card group hover:shadow-xl transition relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <div className="icon-mail text-2xl text-white"></div>
                </div>
                <h4 className="font-semibold text-[var(--text-primary)]">
                  Email
                </h4>
                <p className="text-[var(--text-secondary)] mt-1">
                  nourbelkacemi2022@gmail.com
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/nour-el-houda-belkacemi-7501b1176/"
              target="_blank"
              rel="noopener noreferrer"
              className="card group hover:shadow-xl transition relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-blue-700 rounded-full flex items-center justify-center mb-4">
                  <div className="icon-linkedin text-2xl text-white"></div>
                </div>
                <h4 className="font-semibold text-[var(--text-primary)]">
                  LinkedIn
                </h4>
                <p className="text-[var(--text-secondary)] mt-1">
                  Voir mon profil
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error("Contact component error:", error);
    return null;
  }
}

export default Contact;
