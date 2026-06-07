export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id) as HTMLElement | null;
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
  };
  return (
    <section id="home" className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 font-medium mb-6 animate-pulse-glow">
          <i className="fas fa-star mr-2" />
          <span>30 DIAS GRÁTIS na versão Premium</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Converse com <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">Nexus</span>,
          <br />sua IA inteligente
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
          A primeira plataforma de IA que realmente entende você. Respostas completas, criação de sites, análises profundas e muito mais. Experimente a diferença.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button onClick={() => scrollTo("#pricing")} className="px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold rounded-xl hover:opacity-90 transition-all transform hover:scale-105 shadow-xl text-lg">
            <i className="fas fa-play-circle mr-2" /> Experimentar Grátis
          </button>
          <button onClick={() => scrollTo("#demo")} className="px-8 py-4 bg-white text-primary-600 font-bold rounded-xl border-2 border-primary-200 hover:bg-primary-50 transition-all shadow-lg text-lg">
            <i className="fas fa-video mr-2" /> Ver Demonstração
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { v: "10M+", l: "Conversas", c: "text-primary-600" },
            { v: "99.8%", l: "Precisão", c: "text-secondary-600" },
            { v: "50+", l: "Funcionalidades", c: "text-accent-600" },
            { v: "24/7", l: "Disponível", c: "text-gray-700" },
          ].map((s) => (
            <div key={s.l} className="bg-white p-6 rounded-2xl shadow-lg">
              <div className={`text-3xl font-bold ${s.c}`}>{s.v}</div>
              <div className="text-gray-600">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}