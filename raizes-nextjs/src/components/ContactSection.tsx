export default function ContactSection() {
  return (
    <section id="contato" className="bg-warm dark:bg-dark-section py-20 px-6 mt-20 text-center">
      <h2 className="font-serif text-4xl text-primary dark:text-secondary mb-3">Contato</h2>
      <p className="text-gray-600 dark:text-dark-muted max-w-xl mx-auto mb-10 text-base">
        Entre em contato com nossa equipe para saber mais sobre roteiros, comunidades e visitas guiadas.
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-md hover:-translate-y-1.5 transition-transform duration-200 px-7 py-5 flex items-center gap-4 w-64">
          <span className="text-3xl">📱</span>
          <div className="text-left">
            <h3 className="font-serif text-base font-semibold text-primary dark:text-secondary">WhatsApp</h3>
            <p className="text-sm text-gray-500 dark:text-dark-muted mt-0.5">(83) 99999-1234</p>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-md hover:-translate-y-1.5 transition-transform duration-200 px-7 py-5 flex items-center gap-4 w-64">
          <span className="text-3xl">✉️</span>
          <div className="text-left">
            <h3 className="font-serif text-base font-semibold text-primary dark:text-secondary">Email</h3>
            <p className="text-sm text-gray-500 dark:text-dark-muted mt-0.5">contato@raizesdemarau.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}
