export function Contact() {
  return (
    <section id="contact" className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Precisa de ajuda?</h2>
            <p className="text-gray-600 text-lg">Nossa equipe está pronta para te atender</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="flex items-start mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                  <i className="fab fa-whatsapp text-green-600 text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Suporte via WhatsApp</h3>
                  <p className="text-gray-600">Atendimento rápido e personalizado</p>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <p className="text-gray-600 mb-2">Número para contato:</p>
                <p className="text-2xl font-bold text-gray-800">(61) 99107-4630</p>
                <a href="https://wa.me/5561991074630" target="_blank" rel="noreferrer" className="inline-block mt-4 px-6 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors">
                  <i className="fab fa-whatsapp mr-2" /> Abrir WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="flex items-start mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
                  <i className="fas fa-envelope text-primary-600 text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Email de Suporte</h3>
                  <p className="text-gray-600">Resposta em até 24 horas</p>
                </div>
              </div>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Mensagem enviada! Entraremos em contato em breve.");
                }}
              >
                <div>
                  <label className="block text-gray-700 mb-2">Seu Email</label>
                  <input type="email" required className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="seu@email.com" />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Mensagem</label>
                  <textarea required className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 h-32" placeholder="Como podemos ajudar?" />
                </div>
                <button type="submit" className="w-full py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold rounded-xl hover:opacity-90 transition-colors">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}