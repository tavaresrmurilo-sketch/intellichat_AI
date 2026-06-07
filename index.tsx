import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/intellichat/Header";
import { Hero } from "@/components/intellichat/Hero";
import { DemoChat } from "@/components/intellichat/DemoChat";
import { Features } from "@/components/intellichat/Features";
import { Pricing } from "@/components/intellichat/Pricing";
import { Faq } from "@/components/intellichat/Faq";
import { Contact } from "@/components/intellichat/Contact";
import { Footer } from "@/components/intellichat/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IntelliChat AI - Plataforma Premium de IA" },
      { name: "description", content: "IntelliChat AI: Plataforma avançada de inteligência artificial com versão premium. Experimente 30 dias grátis!" },
      { name: "keywords", content: "IA, inteligência artificial, chatbot premium, criação de sites, assistente virtual" },
      { property: "og:title", content: "IntelliChat AI - Plataforma Premium de IA" },
      { property: "og:description", content: "Converse com Nexus, sua IA inteligente. 30 dias grátis na versão Premium." },
    ],
    links: [
      { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800 font-sans">
      <Header />
      <main>
        <Hero />
        <DemoChat />
        <Features />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
