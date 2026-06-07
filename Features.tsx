import { featuresData } from "@/data/intellichat";

const colorMap = {
  primary: { bg: "bg-primary-100", text: "text-primary-600" },
  secondary: { bg: "bg-secondary-100", text: "text-secondary-600" },
  accent: { bg: "bg-accent-100", text: "text-accent-600" },
} as const;

export function Features() {
  return (
    <section id="features" className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher a <span className="text-primary-600">versão Premium</span>?</h2>
          <p className="text-gray-600 text-lg">Recursos exclusivos que transformam sua experiência com IA</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((f) => {
            const c = colorMap[f.color];
            return (
              <div key={f.title} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-xl ${c.bg} flex items-center justify-center mb-6`}>
                  <i className={`${f.icon} ${c.text} text-2xl`} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{f.title}</h3>
                <p className="text-gray-600">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}