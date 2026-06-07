import { useState } from "react";
import { freeFeaturesData, premiumFeaturesData, type PlanFeature } from "@/data/intellichat";
import { SubscribeModal } from "./SubscribeModal";

function FeatureList({ items }: { items: PlanFeature[] }) {
  return (
    <ul className="space-y-4 mb-8">
      {items.map((it, i) => (
        <li key={i} className="flex items-start">
          <i className={`${it.included ? "fas fa-check text-green-500" : "fas fa-times text-red-400"} mt-1 mr-3`} />
          <span className={it.included ? "text-gray-800" : "text-gray-400"}>{it.text}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  const [copied, setCopied] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const copyPix = async () => {
    try {
      await navigator.clipboard.writeText("072.578.471-77");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <section id="pricing" className="py-16 gradient-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Escolha seu plano</h2>
            <p className="text-white/80 text-lg">Comece com 30 dias grátis, sem compromisso</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Versão Gratuita</h3>
                <p className="text-gray-600">Ideal para experimentar</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-800">R$ 0</span>
                  <span className="text-gray-600">/sempre</span>
                </div>
              </div>
              <FeatureList items={freeFeaturesData} />
              <button className="w-full py-4 border-2 border-primary-500 text-primary-600 font-bold rounded-xl hover:bg-primary-50 transition-colors">
                Começar Gratuitamente
              </button>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-2xl premium-glow relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-2 rounded-full font-bold">
                  MAIS POPULAR
                </div>
              </div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">IntelliChat Premium</h3>
                <p className="text-gray-600">Experiência completa sem limites</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-800">R$ 24,99</span>
                  <span className="text-gray-600">/mês</span>
                </div>
                <p className="text-green-600 font-medium mt-2">
                  <i className="fas fa-gift mr-1" /> 30 dias grátis para testar
                </p>
              </div>
              <FeatureList items={premiumFeaturesData} />

              <div className="mb-8">
                <h4 className="font-bold text-gray-800 mb-4">Método de Pagamento:</h4>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <i className="fas fa-qrcode text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold">PIX</p>
                      <p className="text-sm text-gray-600">Pagamento instantâneo</p>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <p className="text-sm text-gray-600 mb-1">Chave PIX (CPF):</p>
                    <p className="font-mono text-lg font-bold text-gray-800">072.578.471-77</p>
                    <button onClick={copyPix} className={`mt-3 text-sm font-medium ${copied ? "text-green-600" : "text-primary-600 hover:text-primary-700"}`}>
                      <i className={`${copied ? "fas fa-check" : "far fa-copy"} mr-1`} />
                      {copied ? "Chave copiada!" : "Copiar chave PIX"}
                    </button>
                  </div>
                </div>
              </div>

              <button onClick={() => setShowModal(true)} className="w-full py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold rounded-xl hover:opacity-90 transition-all transform hover:scale-105 shadow-lg">
                <i className="fas fa-crown mr-2" />
                Assinar Premium com 30 Dias Grátis
              </button>
            </div>
          </div>
        </div>
      </div>
      {showModal && <SubscribeModal onClose={() => setShowModal(false)} />}
    </section>
  );
}