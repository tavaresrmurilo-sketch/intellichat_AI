import { footerProductLinks, footerResourceLinks, footerLegalLinks, type FooterLink } from "@/data/intellichat";

function LinkList({ items }: { items: FooterLink[] }) {
  return (
    <ul className="space-y-3">
      {items.map((l) => (
        <li key={l.label}>
          <a href={l.href} className="text-gray-400 hover:text-white transition-colors">{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center">
                <i className="fas fa-brain text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">IntelliChat AI</h2>
                <p className="text-sm text-gray-400">Powered by Nexus</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              A plataforma de IA mais inteligente e completa do mercado. Respostas profundas, criação avançada e conversas naturais.
            </p>
            <div className="flex space-x-4">
              {["fa-twitter", "fa-linkedin-in", "fa-instagram"].map((ic) => (
                <a key={ic} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <i className={`fab ${ic}`} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Produto</h3>
            <LinkList items={footerProductLinks} />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Recursos</h3>
            <LinkList items={footerResourceLinks} />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-6">Legal</h3>
            <LinkList items={footerLegalLinks} />
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 IntelliChat AI. Todos os direitos reservados.</p>
          <p className="mt-2 text-sm">Desenvolvido com ❤️ para revolucionar conversas com IA</p>
        </div>
      </div>
    </footer>
  );
}