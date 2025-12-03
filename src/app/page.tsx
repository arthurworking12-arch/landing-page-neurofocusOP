"use client"

import { Brain, Target, Zap, CheckCircle, Sparkles, ArrowRight, Focus, Clock, TrendingUp, Shield } from "lucide-react"

export default function NeuroFocusLanding() {
  const scrollToOffer = () => {
    const offerSection = document.getElementById('oferta-especial');
    if (offerSection) {
      offerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-purple-800/10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full mb-8 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">IA Integrada para Máximo Desempenho</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent leading-tight">
            NeuroFocus
          </h1>
          
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-4 font-light">
            Transforme Distração em <span className="text-purple-400 font-semibold">Foco Absoluto</span>
          </p>
          
          <p className="text-base sm:text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            O aplicativo definitivo para desenvolver foco real, eliminar a procrastinação e organizar seu dia com métodos científicos e IA personalizada.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToOffer}
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 flex items-center gap-2"
            >
              Começar Agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-purple-400" />
              <span>Apenas R$ 39,90</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-purple-400" />
              <span>Resultados em 7 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-purple-400" />
              <span>IA Personalizada</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-purple-950/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Você se identifica com isso?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Milhões de pessoas lutam diariamente contra esses desafios
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: "Mente Dispersa", desc: "Dificuldade em manter o foco em uma tarefa por mais de alguns minutos" },
              { icon: Clock, title: "Procrastinação Crônica", desc: "Adiar constantemente tarefas importantes até o último momento" },
              { icon: Target, title: "Falta de Organização", desc: "Perder prazos, esquecer compromissos e sentir-se sempre sobrecarregado" },
              { icon: Zap, title: "Energia Desperdiçada", desc: "Começar várias coisas ao mesmo tempo e não terminar nenhuma" },
              { icon: TrendingUp, title: "Baixa Produtividade", desc: "Trabalhar muito mas sentir que não produz o suficiente" },
              { icon: Shield, title: "Controle Mental Fraco", desc: "Distrações constantes roubam seu tempo e energia mental" },
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                <item.icon className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-purple-950/20 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">A Solução Definitiva</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Como o <span className="text-purple-400">NeuroFocus</span> Funciona
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Métodos científicos combinados com inteligência artificial para resultados reais
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 bg-gradient-to-br from-purple-900/30 to-purple-800/10 border border-purple-500/30 rounded-3xl backdrop-blur-sm">
              <div className="w-16 h-16 bg-purple-600/30 rounded-2xl flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Exercícios Guiados</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Técnicas práticas de neurociência aplicada que você pode usar imediatamente. 
                Cada exercício é projetado para fortalecer sua capacidade de foco e atenção.
              </p>
              <ul className="space-y-2">
                {["Técnicas de respiração focada", "Meditação para concentração", "Exercícios de atenção plena"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-400">
                    <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-8 bg-gradient-to-br from-purple-900/30 to-purple-800/10 border border-purple-500/30 rounded-3xl backdrop-blur-sm">
              <div className="w-16 h-16 bg-purple-600/30 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Estratégias de Rotina</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Organize seu dia de forma inteligente com sistemas comprovados. 
                Crie hábitos consistentes que realmente funcionam para você.
              </p>
              <ul className="space-y-2">
                {["Planejamento diário otimizado", "Técnica Pomodoro adaptada", "Gestão de energia mental"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-400">
                    <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Feature Highlight */}
          <div className="relative p-8 md:p-12 bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-purple-900/40 border border-purple-500/50 rounded-3xl backdrop-blur-sm overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">IA Neurológica Integrada</h3>
                  <p className="text-purple-300">Seu assistente pessoal de foco e produtividade</p>
                </div>
              </div>
              
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Nossa inteligência artificial foi treinada especificamente para entender os desafios de concentração 
                e produtividade. Ela aprende com você e oferece suporte personalizado em tempo real, 
                adaptando-se ao seu perfil único.
              </p>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "Análise de Padrões", desc: "Identifica seus momentos de maior foco" },
                  { title: "Sugestões Personalizadas", desc: "Recomendações baseadas no seu perfil" },
                  { title: "Suporte 24/7", desc: "Ajuda instantânea quando precisar" },
                  { title: "Ajustes Inteligentes", desc: "Adapta estratégias ao seu progresso" },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-black/30 rounded-xl border border-purple-500/20">
                    <h4 className="font-semibold mb-2 text-purple-300">{item.title}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-purple-950/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Resultados que Você Vai Alcançar
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Transforme sua vida com mudanças reais e mensuráveis
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Focus,
                title: "Foco Intenso",
                desc: "Mantenha a concentração por horas, não minutos",
                stat: "+300%",
                statDesc: "aumento médio de foco"
              },
              {
                icon: TrendingUp,
                title: "Produtividade Real",
                desc: "Complete mais tarefas em menos tempo",
                stat: "2-3x",
                statDesc: "mais produtivo"
              },
              {
                icon: CheckCircle,
                title: "Hábitos Consistentes",
                desc: "Crie rotinas que realmente funcionam",
                stat: "90%",
                statDesc: "taxa de sucesso"
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-purple-400 mb-2">{item.stat}</div>
                <div className="text-sm text-gray-400 mb-4">{item.statDesc}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="oferta-especial" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-purple-950/20 to-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Invista no Seu Foco
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Acesso completo a todas as funcionalidades por um preço único
            </p>
          </div>

          <div className="relative p-8 md:p-12 bg-gradient-to-br from-purple-900/40 to-purple-800/20 border-2 border-purple-500/50 rounded-3xl backdrop-blur-sm">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full">
              <span className="text-sm font-semibold">Oferta Especial</span>
            </div>
            
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-2xl text-gray-400 line-through">R$ 97,00</span>
                <span className="px-3 py-1 bg-purple-600/30 rounded-full text-sm font-semibold text-purple-300">
                  60% OFF
                </span>
              </div>
              <div className="text-6xl sm:text-7xl font-bold text-white mb-2">
                R$ 39<span className="text-3xl">,90</span>
              </div>
              <p className="text-purple-300 font-medium">Pagamento único • Acesso vitalício</p>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "Acesso completo a todos os exercícios guiados",
                "IA personalizada com suporte 24/7",
                "Estratégias de rotina e planejamento",
                "Técnicas de foco e concentração",
                "Atualizações gratuitas para sempre",
                "Suporte prioritário via chat",
                "Garantia de 7 dias ou seu dinheiro de volta"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <a 
              href="https://pay.kiwify.com.br/EtApE6T"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full group px-10 py-5 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 rounded-xl font-bold text-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 text-center"
            >
              <span className="flex items-center justify-center gap-2">
                Garantir Meu Acesso Agora
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            <p className="text-center text-sm text-gray-400 mt-6">
              🔒 Pagamento 100% seguro • Satisfação garantida
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent">
            NeuroFocus
          </div>
          <p className="text-gray-400 mb-6">
            Transformando distração em foco absoluto
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-purple-400 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Termos</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Contato</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Suporte</a>
          </div>
          <div className="mt-8 text-xs text-gray-600">
            © 2024 NeuroFocus. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
