import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { initialChat, type ChatMessage } from "@/data/intellichat";
import { askNexus } from "@/lib/nexus-chat.functions";

function now() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function mdToHtml(md: string) {
  const escaped = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, '<code class="bg-gray-200 px-1 rounded">$1</code>')
    .replace(/\n/g, "<br>");
}

export function DemoChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChat);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const ask = useServerFn(askNexus);

  useEffect(() => {
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const nextMessages: ChatMessage[] = [
      ...messages,
      { sender: "user", message: text, time: now() },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    try {
      const history = nextMessages.map((m) => ({
        role: m.sender === "user" ? ("user" as const) : ("assistant" as const),
        content: m.message.replace(/<[^>]+>/g, " "),
      }));
      const res = await ask({ data: { messages: history } });
      setMessages((m) => [
        ...m,
        { sender: "ai", message: mdToHtml(res.text), time: now() },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [
        ...m,
        {
          sender: "ai",
          message:
            "Desculpe, tive um problema para responder agora. Tente novamente em instantes.",
          time: now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experimente o poder da <span className="text-primary-600">Nexus</span></h2>
          <p className="text-gray-600 text-lg">Veja como nossa IA responde de forma completa e inteligente</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <i className="fas fa-robot text-white text-2xl" />
                </div>
                <div>
                  <h3 className="text-white text-xl font-bold">Nexus AI</h3>
                  <p className="text-white/80">Online • Pronto para ajudar</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="text-white">Premium Ativo</span>
              </div>
            </div>
          </div>

          <div ref={containerRef} className="p-6 h-96 overflow-y-auto scrollbar-thin">
            {messages.map((msg, i) => (
              <div key={i} className={`mb-6 ${msg.sender === "user" ? "text-right" : ""}`}>
                <div className={`inline-block p-4 max-w-[80%] ${msg.sender === "user" ? "user-bubble bg-primary-100" : "chat-bubble bg-gray-100"}`}>
                  <div className="text-gray-800" dangerouslySetInnerHTML={{ __html: msg.message }} />
                  <div className="text-xs text-gray-500 mt-2">{msg.time}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="mb-6">
                <div className="chat-bubble bg-gray-100 inline-block p-4">
                  <div className="flex space-x-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t p-6">
            <div className="flex">
              <input
                type="text"
                value={input}
                disabled={loading}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                placeholder="Pergunte algo para a Nexus... (ex: Como criar um site moderno?)"
                className="flex-1 p-4 border rounded-l-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-60"
              />
              <button onClick={send} disabled={loading} className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 rounded-r-2xl font-semibold hover:opacity-90 transition-colors disabled:opacity-60">
                <i className="fas fa-paper-plane" />
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-3 text-center">
              <i className="fas fa-info-circle mr-1" />
              Esta é uma demonstração. Na versão completa, Nexus responde com profundidade em qualquer assunto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}