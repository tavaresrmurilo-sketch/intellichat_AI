import { useState } from "react";

export function SubscribeModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const confirm = () => {
    if (!email) {
      alert("Por favor, insira seu email.");
      return;
    }
    alert(`Inscrição confirmada para ${email}! Acesse seu email para mais instruções.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-crown text-white text-3xl" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Assinar IntelliChat Premium</h3>
          <p className="text-gray-600">30 dias grátis, depois R$ 24,99/mês</p>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-gray-700 mb-2">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full p-4 border rounded-xl" placeholder="seu@email.com" />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Senha</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full p-4 border rounded-xl" placeholder="Crie uma senha" />
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-xl mb-6">
          <p className="text-sm text-gray-600 mb-2">Pagamento via PIX:</p>
          <p className="font-mono font-bold text-lg">072.578.471-77</p>
          <p className="text-sm text-gray-600 mt-2">Após o pagamento, seu acesso será liberado instantaneamente.</p>
        </div>

        <div className="flex gap-4">
          <button onClick={onClose} className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium">Cancelar</button>
          <button onClick={confirm} className="flex-1 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-bold">Confirmar</button>
        </div>
      </div>
    </div>
  );
}