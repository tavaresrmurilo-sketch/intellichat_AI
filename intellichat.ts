export type NavItem = { label: string; href: string; icon: string };
export type Feature = { title: string; description: string; icon: string; color: "primary" | "secondary" | "accent" };
export type PlanFeature = { text: string; included: boolean };
export type FaqItem = { question: string; answer: string };
export type FooterLink = { label: string; href: string };
export type ChatMessage = { sender: "user" | "ai"; message: string; time: string };

export const navigationData: NavItem[] = [
  { label: "Início", href: "#home", icon: "fas fa-home" },
  { label: "Recursos", href: "#features", icon: "fas fa-star" },
  { label: "Preços", href: "#pricing", icon: "fas fa-tag" },
  { label: "FAQ", href: "#faq", icon: "fas fa-question-circle" },
  { label: "Contato", href: "#contact", icon: "fas fa-phone" },
];

export const featuresData: Feature[] = [
  { title: "Respostas Completas", description: "Nexus fornece respostas detalhadas e aprofundadas, não apenas fragmentos. Perfeito para aprendizado e trabalho.", icon: "fas fa-comment-alt", color: "primary" },
  { title: "Criação de Sites", description: "Geração completa de código HTML, CSS e JavaScript com explicações passo a passo. Do básico ao avançado.", icon: "fas fa-code", color: "secondary" },
  { title: "Análise de Documentos", description: "Envie PDFs, Word, Excel e imagens. Nexus analisa e responde com base no conteúdo dos seus arquivos.", icon: "fas fa-file-alt", color: "accent" },
  { title: "Conversas Ilimitadas", description: "Sem limites de mensagens. Converse o quanto quiser sobre qualquer assunto, 24 horas por dia.", icon: "fas fa-infinity", color: "primary" },
  { title: "Contexto Extendido", description: "Memória de 128K tokens. Nexus lembra de conversas longas e mantém contexto por dias.", icon: "fas fa-brain", color: "secondary" },
  { title: "Exportação Avançada", description: "Exporte conversas em PDF, Markdown ou HTML. Compartilhe insights facilmente com sua equipe.", icon: "fas fa-download", color: "accent" },
];

export const freeFeaturesData: PlanFeature[] = [
  { text: "Mensagens ilimitadas", included: true },
  { text: "Respostas completas e profundas", included: true },
  { text: "Contexto limitado (4K tokens)", included: true },
  { text: "Criação de sites básica", included: true },
  { text: "Sem análise de documentos", included: false },
  { text: "Sem exportação", included: false },
  { text: "Sem suporte prioritário", included: false },
];

export const premiumFeaturesData: PlanFeature[] = [
  { text: "Mensagens ilimitadas", included: true },
  { text: "Respostas completas e profundas", included: true },
  { text: "Contexto extendido (128K tokens)", included: true },
  { text: "Criação avançada de sites", included: true },
  { text: "Análise de documentos e imagens", included: true },
  { text: "Exportação em múltiplos formatos", included: true },
  { text: "Suporte prioritário 24/7", included: true },
];

export const faqData: FaqItem[] = [
  { question: "Como funciona o período de teste de 30 dias?", answer: "Você tem acesso completo a todos os recursos Premium por 30 dias sem custo. Após esse período, se não cancelar, será cobrado R$ 24,99/mês. Você pode cancelar a qualquer momento durante o teste." },
  { question: "A Nexus realmente cria sites completos?", answer: "Sim! Nexus gera código HTML, CSS e JavaScript completo, com explicações passo a passo. Desde landing pages simples até sites mais complexos com funcionalidades interativas." },
  { question: "Como faço o pagamento via PIX?", answer: "Após se inscrever no Premium, você receberá a chave PIX: 072.578.471-77. O pagamento é instantâneo e seu acesso é liberado imediatamente após a confirmação." },
  { question: "Posso cancelar a qualquer momento?", answer: "Sim! O cancelamento é instantâneo e sem taxas. Você mantém o acesso até o final do período já pago." },
  { question: "A IntelliChat AI funciona no celular?", answer: "Perfeitamente! Nossa plataforma é 100% responsiva e funciona em qualquer dispositivo com navegador moderno." },
  { question: "Quais tipos de documentos posso enviar para análise?", answer: "PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx), imagens (JPG, PNG) e textos. Nexus extrai e analisa o conteúdo para responder suas perguntas." },
];

export const footerProductLinks: FooterLink[] = [
  { label: "Versão Gratuita", href: "#free" },
  { label: "IntelliChat Premium", href: "#premium" },
  { label: "Para Empresas", href: "#enterprise" },
  { label: "API para Desenvolvedores", href: "#api" },
];
export const footerResourceLinks: FooterLink[] = [
  { label: "Documentação", href: "#docs" },
  { label: "Tutoriais", href: "#tutorials" },
  { label: "Blog", href: "#blog" },
  { label: "Comunidade", href: "#community" },
];
export const footerLegalLinks: FooterLink[] = [
  { label: "Termos de Uso", href: "#terms" },
  { label: "Política de Privacidade", href: "#privacy" },
  { label: "Cookies", href: "#cookies" },
  { label: "Status do Serviço", href: "#status" },
];

export const initialChat: ChatMessage[] = [
  { sender: "user", message: "Como criar um site moderno para uma loja online?", time: "10:30" },
  { sender: "ai", message: "Para criar um site moderno para loja online, siga estes passos:<br><br>1. <strong>Planejamento</strong>: Defina produtos, público-alvo e funcionalidades necessárias (carrinho, pagamentos, etc.)<br>2. <strong>Design</strong>: Use paleta de cores moderna, tipografia clara e layout responsivo<br>3. <strong>Tecnologia</strong>: Recomendo React/Vue.js para frontend, Node.js/Django para backend<br>4. <strong>Pagamentos</strong>: Integre com Mercado Pago, PagSeguro ou Stripe<br>5. <strong>SEO</strong>: Otimize para mecanismos de busca desde o início<br><br>Posso gerar um código completo para você! Quer que eu crie um exemplo?", time: "10:31" },
];

export const aiResponses = [
  "Ótima pergunta! A Nexus pode te ajudar com isso. Para uma resposta completa e personalizada, assine a versão Premium e tenha acesso ilimitado a todas as funcionalidades.",
  "Interessante! Na versão Premium, eu forneço respostas detalhadas passo a passo, com exemplos de código e melhores práticas. Quer experimentar?",
  "Essa é uma questão que merece uma análise profunda. Com o Premium, eu posso criar um plano completo, analisar suas necessidades específicas e fornecer soluções personalizadas.",
  "Excelente tópico! A versão gratuita oferece uma amostra, mas o Premium desbloqueia respostas completas, exemplos práticos e suporte para implementação.",
];