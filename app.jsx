import React, { useState, useEffect } from 'react';
import { ShoppingCart, MessageCircle, Timer, ShieldCheck, CreditCard, Zap, Star, Smartphone, Watch, Headphones } from 'lucide-react';

const LojaEletronicosPremium = () => {
  const [timeLeft, setTimeLeft] = useState(900); 
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 900));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const produtos = [
    {
      id: 1,
      categoria: "Smartphone",
      nome: "iPhone 15 Pro Max 256GB",
      precoDe: "R$ 8.499,00",
      precoPor: "R$ 4.299,00",
      imagem: "https://images.pexels.com/photos/147411/pexels-photo-147411.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Titânio Aeroespacial, Chip A17 Pro e Câmera Periscópio 5x."
    },
    {
      id: 2,
      categoria: "Smartphone",
      nome: "Samsung Galaxy S24 Ultra",
      precoDe: "R$ 7.299,00",
      precoPor: "R$ 3.150,00",
      imagem: "https://images.pexels.com/photos/6083531/pexels-photo-6083531.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Inteligência Artificial Galaxy AI, S-Pen integrada e Tela Dynamic AMOLED."
    },
    {
      id: 3,
      categoria: "Relógio",
      nome: "Apple Watch Ultra 2",
      precoDe: "R$ 6.800,00",
      precoPor: "R$ 2.100,00",
      imagem: "https://images.pexels.com/photos/4360631/pexels-photo-4360631.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Caixa de Titânio, GPS de precisão e resistência a 100m de profundidade."
    },
    {
      id: 4,
      categoria: "Acessórios",
      nome: "AirPods Max (Noise Cancelling)",
       precoDe: "R$ 6.500,00",
      precoPor: "R$ 1.450,00",
      imagem: "https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Áudio de alta fidelidade, cancelamento de ruído ativo e design icônico."
    },
    {
      id: 5,
      categoria: "Smartphone",
      nome: "Xiaomi 14 Ultra",
      precoDe: "R$ 5.999,00",
      precoPor: "R$ 2.800,00",
      imagem: "https://images.pexels.com/photos/147411/pexels-photo-147411.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Lente Leica, Carregamento ultra rápido e Performance extrema."
    },
    {
      id: 6,
      categoria: "Relógio",
      nome: "Samsung Galaxy Watch 6 Classic",
      precoDe: "R$ 2.100,00",
      precoPor: "R$ 890,00",
      imagem: "https://images.pexels.com/photos/4360631/pexels-photo-4360631.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Aro giratório clássico, monitoramento de saúde avançado e Wear OS."
    }
  ];

  const handleBuyNow = (prod) => {
    setSelectedProduct(prod);
  };

  const handleWhatsApp = (prod) => {
    const msg = encodeURIComponent(`Olá! Quero aproveitar a oferta do ${prod.nome} por ${prod.precoPor} no site. Ainda tem estoque?`);
    window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100">
      {/* Header de Urgência */}
      <div className="bg-blue-600 text-white py-2 px-4 text-center font-bold flex items-center justify-center gap-2 sticky top-0 z-50 shadow-lg">
        <Timer size={18} className="animate-pulse" />
        <span className="text-sm md:text-base">OFERTAS EXCLUSIVAS: EXPIRAM EM {formatTime(timeLeft)}</span>
        </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-20 px-6 text-center border-b border-slate-800">
        <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
          TECH STORE PREMIUM <br /> FIM DE ANO 🚀
        </h1>
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
          Os lançamentos mais desejados de 2026 com preços de importação direta. 
          <span className="text-blue-400 font-semibold"> Estoque limitado para as últimas unidades do ano.</span>
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 bg-slate-800 px-5 py-2 rounded-full text-sm font-medium border border-slate-700">
            <ShieldCheck size={16} className="text-blue-400" /> Garantia de 1 Ano
          </div>
          <div className="flex items-center gap-2 bg-slate-800 px-5 py-2 rounded-full text-sm font-medium border border-slate-700">
            <Zap size={16} className="text-blue-400" /> Envio Prioritário
          </div>
         </div>
      </section>

      {/* Vitrine de Produtos */}
      <main className="max-w-7xl mx-auto py-16 px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {produtos.map((prod) => (
          <div key={prod.id} className="bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-800 hover:border-blue-500 transition-all group">
            <div className="relative h-72 overflow-hidden">
              <img src={prod.imagem} alt={prod.nome} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {prod.categoria}
              </div>
              <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase animate-bounce">
                -60% OFF
              </div>
            </div>
            
            <div className="p-8">
              <div className="flex items-center gap-1 text-yellow-500 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                <span className="text-slate-500 text-xs ml-2">(4.9/5.0)</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{prod.nome}</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">{prod.desc}</p>
              
              <div className="mb-8">
                <span className="text-slate-500 line-through text-sm block mb-1">{prod.precoDe}</span>
                <span className="text-4xl font-black text-white">{prod.precoPor}</span>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => handleBuyNow(prod)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20"
                >
                  <ShoppingCart size={20} /> Comprar Agora
                </button>
                <button 
                  onClick={() => handleWhatsApp(prod)}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all border border-slate-700"
                >
                  <MessageCircle size={20} /> Consultar no WhatsApp
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Footer de Confiança */}
      <footer className="bg-slate-950 border-t border-slate-900 py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center items-center gap-8 mb-10 opacity-40 grayscale hover:grayscale-0 transition-all">
            <CreditCard size={40} />
            <span className="text-2xl font-black italic tracking-tighter">STONE</span>
            <span className="text-2xl font-black italic tracking-tighter">TON</span>
            <span className="text-2xl font-black italic tracking-tighter">PIX</span>
          </div>
          <p className="text-slate-600 text-sm">© 2026 Tech Store Premium. Especialistas em Eletrônicos de Alta Performance.</p>
        </div>
      </footer>

      {/* Modal de Checkout (Simulação Pagar.me) */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-slate-900 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-slate-800 animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-800 p-6 border-b border-slate-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Checkout Seguro</h2>
              <button onClick={() => setSelectedProduct(null)} className="text-slate-400 hover:text-white text-2xl">&times;</button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-4 mb-8 p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <img src={selectedProduct.imagem} className="w-20 h-20 rounded-xl object-cover" />
                <div>
                  <p className="font-bold text-white">{selectedProduct.nome}</p>
                  <p className="text-blue-400 font-black text-xl">{selectedProduct.precoPor}</p>
                </div>
              </div>

              <div className="space-y-5">
                <label className="block">
                  <span className="text-sm font-medium text-slate-400">Método de Pagamento</span>
                  <select className="mt-1 block w-full rounded-xl border-slate-700 bg-slate-800 text-white p-3 border focus:ring-blue-500 focus:border-blue-500 outline-none transition-all">
                    <option>Pix (Aprovação Instantânea)</option>
                    <option>Cartão de Crédito (Até 12x)</option>
                    <option>Boleto Bancário</option>
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-sm font-medium text-slate-400">Nome Completo</span>
                    <input type="text" placeholder="Nome no cartão" className="mt-1 block w-full rounded-xl border-slate-700 bg-slate-800 text-white p-3 border outline-none focus:border-blue-500" />
                  </label>
                  <label className="block">
                    <span className="text-sm font-medium text-slate-400">CPF</span>
                    <input type="text" placeholder="000.000.000-00" className="mt-1 block w-full rounded-xl border-slate-700 bg-slate-800 text-white p-3 border outline-none focus:border-blue-500" />
                  </label>
                </div>

                <div className="p-4 bg-blue-900/30 rounded-2xl border border-blue-800/50 text-blue-300 text-xs leading-relaxed">
                  <strong className="text-blue-400">Segurança Stone:</strong> Seus dados são criptografados via SSL. O pagamento é processado instantaneamente pelo gateway Pagar.me.
                </div>

                <button 
                  onClick={() => alert('Integração Pagar.me: Enviando dados para processamento de pagamento...')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-900/40"
                >
                  Finalizar Compra
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LojaEletronicosPremium;