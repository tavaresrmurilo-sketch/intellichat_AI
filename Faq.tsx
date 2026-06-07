import { useState } from "react";
import { faqData } from "@/data/intellichat";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
          <p className="text-gray-600 text-lg">Tire suas dúvidas sobre a IntelliChat AI</p>
        </div>
        <div className="space-y-4">
          {faqData.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg">
                <button onClick={() => setOpenIndex(open ? null : i)} className="w-full text-left flex justify-between items-center">
                  <h3 className="text-lg font-bold text-gray-800">{item.question}</h3>
                  <i className={`fas fa-chevron-down text-primary-600 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open && <div className="mt-4"><p className="text-gray-600">{item.answer}</p></div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}