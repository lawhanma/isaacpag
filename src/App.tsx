/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Search, 
  Bot, 
  BarChart3, 
  Zap, 
  Target, 
  CheckCircle2, 
  ChevronDown, 
  ArrowRight, 
  Quote, 
  Star,
  Users,
  DollarSign
} from 'lucide-react';
import { useState, useEffect } from 'react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-brand-green selection:text-dark-bg">
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <StatsBar />
      <Features />
      <SystemPreview />
      <ObjectionSection />
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

function AnnouncementBar() {
  return (
    <div className="bg-brand-green/10 border-b border-brand-green/20 py-2 relative overflow-hidden">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap gap-12 text-xs font-medium tracking-widest uppercase text-brand-green"
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="flex items-center gap-2">
            <CheckCircle2 className="w-3 h-3" /> Acesso imediato
            <CheckCircle2 className="w-3 h-3" /> Sem experiência necessária
            <CheckCircle2 className="w-3 h-3" /> Funciona hoje
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-white/5 py-4">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl font-bold tracking-tight">APEX <span className="text-shopee-orange">SHOP</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#features" className="hover:text-brand-green transition-colors">Recursos</a>
          <a href="#pricing" className="hover:text-brand-green transition-colors">Planos</a>
          <a href="#faq" className="hover:text-brand-green transition-colors">FAQ</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl blur-[120px] opacity-20 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-green rounded-full" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-brand-blue rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-xs font-bold mb-8 uppercase tracking-widest"
        >
          <Zap className="w-3 h-3 fill-current" />
          O atalho definitivo para lucrar na <span className="text-shopee-orange">Shopee</span>
        </motion.div>

        <motion.h1 
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 leading-[1.1] md:leading-[0.95] tracking-tight max-w-5xl mx-auto"
          {...fadeInUp}
        >
          O jeito mais rápido e inteligente de <span className="neon-text-gradient">faturar</span> na <span className="text-shopee-orange">Shopee</span> todos os dias
        </motion.h1>

        <motion.p 
          className="text-base md:text-xl text-white/60 max-w-2xl mx-auto mb-10 md:mb-12 px-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Automatize vendas, descubra produtos virais e escale seu faturamento sem precisar de experiência prévia.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4 sm:px-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <motion.a 
            href="#pricing"
            className="w-full sm:w-auto px-10 py-5 rounded-2xl neon-gradient text-dark-bg font-black text-lg hover:scale-105 transition-transform shadow-[0_0_25px_rgba(0,255,133,0.4)] group flex items-center justify-center cursor-pointer"
          >
            COMEÇAR AGORA
            <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <a 
            href="#pricing"
            className="w-full sm:w-auto px-10 py-5 rounded-2xl border border-white/10 bg-white/5 font-bold text-lg hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"
          >
            VER PLANOS
          </a>
        </motion.div>

        <motion.div 
          className="mt-16 pt-16 border-t border-white/5 flex flex-wrap justify-center gap-12 opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm font-medium tracking-wide">Pare de perder tempo testando no escuro. Comece o que já funciona AGORA.</p>
        </motion.div>
      </div>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { label: "Vendedores ativos", value: "+3.000", icon: Users },
    { label: "Vendas detectadas", value: "R$ 700k+", icon: DollarSign },
    { label: "Produtos analisados", value: "50k+", icon: BarChart3 }
  ];

  return (
    <div className="container mx-auto px-6 -mt-8 md:-mt-12 mb-24 md:mb-32 relative z-20">
      <div className="grid md:grid-cols-3 gap-1 glass-card p-1 rounded-2xl border border-white/10 overflow-hidden">
        {stats.map((stat, i) => (
          <div key={i} className="bg-dark-bg/50 p-6 md:p-8 flex items-center gap-4 md:gap-6 group hover:bg-white/5 transition-colors">
            <div className="p-3 rounded-xl bg-brand-green/10 text-brand-green group-hover:scale-110 transition-transform">
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-3xl font-bold font-display">{stat.value}</div>
              <div className="text-xs text-white/40 uppercase tracking-widest font-bold">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Features() {
  const features = [
    {
      title: "Produtos Virais",
      desc: "Descobre produtos com alto potencial de escala antes de todo mundo.",
      icon: TrendingUp
    },
    {
      title: "Análise Realtime",
      desc: "Monitore concorrentes e veja o que eles estão vendendo por minuto.",
      icon: Search
    },
    {
      title: "Automação Inteligente",
      desc: "Transforme processos manuais em automáticos e ganhe tempo.",
      icon: Bot
    },
    {
      title: "Faturamento Real",
      desc: "Tenha acesso a dados reais de faturamento de cada produto analisado.",
      icon: DollarSign
    },
    {
      title: "Tendências 2024",
      desc: "Algoritmo atualizado diariamente com as métricas mais recentes.",
      icon: Zap
    },
    {
      title: "Foco total",
      desc: "Ideal para quem está começando do zero ou já é experiente.",
      icon: Target
    }
  ];

  return (
    <section id="features" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">O que o sistema faz por você</h2>
          <p className="text-white/60 max-w-xl mx-auto">Tudo que você precisa para dominar o marketplace da <span className="text-shopee-orange">Shopee</span> com dados precisos.</p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f, i) => (
            <motion.div 
              key={i}
              variants={fadeInUp}
              className="p-8 rounded-2xl glass-card border border-white/5 hover:border-brand-green/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 text-brand-green group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SystemPreview() {
  return (
    <section className="py-32 bg-dark-card/50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
              Enquanto outros tentam adivinhar, você <span className="text-brand-green">valida.</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Nosso sistema analisa milhões de pontos de dados para entregar mastigado o que realmente coloca dinheiro no bolso. Chega de amadorismo.
            </p>
            <div className="space-y-4">
              {[
                "Lista de produtos em ascensão rápida",
                "Métricas de cliques e conversão estimadas",
                "Tag de 'Alta Demanda' por região",
                "Faturamento diário rastreado"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-brand-green" />
                  </div>
                  <span className="text-white/80 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative px-4 md:px-0">
            {/* Pseudo-Dashboard Mockup */}
            <div className="relative glass-card rounded-2xl border border-white/10 p-4 shadow-2xl skew-y-1 md:skew-y-3 lg:-skew-y-3 hover:skew-y-0 transition-transform duration-700">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-white/30">APEX ENGINE V.2.0</div>
              </div>
              
              <div className="space-y-4">
                {[
                  { name: "Fone Bluetooth G9", sales: "142/h", trend: "+24%", status: "ALTA DEMANDA" },
                  { name: "Umidificador USB", sales: "89/h", trend: "+12%", status: "EM ALTA" },
                  { name: "Câmera de Segurança", sales: "56/h", trend: "+45%", status: "VIRALIZANDO" }
                ].map((p, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 flex items-center justify-between border border-white/5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-brand-green/10" />
                      <div>
                        <div className="font-bold text-sm">{p.name}</div>
                        <div className="text-[10px] text-white/40">{p.sales} vds/hora</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-brand-green text-xs font-bold">{p.trend}</div>
                      <div className="text-[9px] bg-brand-green/10 text-brand-green px-2 py-0.5 rounded font-black mt-1 uppercase">
                        {p.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Float Graph Card */}
              <div className="absolute -bottom-10 -right-10 bg-brand-green text-dark-bg p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="text-xs font-bold uppercase opacity-60">Faturamento Real</div>
                <div className="text-3xl font-black mt-1">R$ 12.450,20</div>
                <div className="mt-4 flex gap-1 items-end h-8">
                  {[2, 5, 3, 8, 4, 9, 7].map((h, i) => (
                    <div key={i} className="flex-1 bg-dark-bg/20 rounded-t" style={{ height: `${h * 10}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ObjectionSection() {
  return (
    <section className="py-32 bg-dark-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,133,0.05),transparent)] pointer-events-none" />
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
          Você não está falhando... <br />
          <span className="text-white/40">só está usando o método errado.</span>
        </h2>
        <p className="text-xl text-white/50 max-w-3xl mx-auto mb-12 leading-relaxed">
          A maioria perde dinheiro testando produtos sem dados. O Apex Shop elimina esse risco mostrando exatamente o que está vendendo <span className="text-white font-bold underline decoration-brand-green underline-offset-4">agora</span>.
        </p>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Acesso completo ao Apex Shop</h2>
          <p className="text-white/60">Escolha o plano que faz mais sentido para o seu momento.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Monthly */}
          <div className="p-6 md:p-10 rounded-3xl glass-card border border-white/5 hover:border-white/20 transition-all flex flex-col">
            <div className="mb-6 md:mb-8">
              <h3 className="text-xl md:text-2xl font-bold mb-2">🔥 Plano Mensal</h3>
              <p className="text-white/50 text-xs md:text-sm">Assinatura recorrente</p>
            </div>
            <div className="mb-6 md:mb-8 font-display">
              <span className="text-4xl md:text-5xl font-bold">R$ 149</span>
              <span className="text-white/40 text-sm md:text-base"> /mês</span>
            </div>
            <ul className="space-y-3 md:space-y-4 mb-10 md:mb-12 flex-grow">
              <PricingFeature text="Acesso total ao sistema" />
              <PricingFeature text="Atualizações em tempo real" />
              <PricingFeature text="Suporte prioritário" />
              <PricingFeature text="Busca de produtos virais" />
            </ul>
            <a 
              href="https://go.ironpayapp.com.br/7eovlv2oro?affh=vck2qzakt6" 
              className="w-full py-4 rounded-xl border border-white/20 font-bold hover:bg-white/5 transition-all text-center"
            >
              COMEÇAR MENSAL
            </a>
          </div>

          {/* Lifetime */}
          <div className="p-6 md:p-10 rounded-3xl bg-brand-green/10 border-2 border-brand-green relative overflow-hidden shadow-[0_0_50px_rgba(0,255,133,0.1)] flex flex-col">
            <div className="absolute top-4 right-4 bg-brand-green text-dark-bg text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
              MELHOR OFERTA
            </div>
            <div className="mb-6 md:mb-8">
              <h3 className="text-xl md:text-2xl font-bold mb-2">👑 Plano Vitalício</h3>
              <p className="text-white/40 text-xs md:text-sm">Pagamento Único</p>
            </div>
            <div className="mb-6 md:mb-8 font-display">
              <span className="text-4xl md:text-5xl font-bold">R$ 249</span>
              <span className="text-white/40 text-sm md:text-base"> /único</span>
            </div>
            <ul className="space-y-3 md:space-y-4 mb-10 md:mb-12 flex-grow">
              <PricingFeature text="Acesso para sempre (sem mensalidades)" />
              <PricingFeature text="Futuras atualizações inclusas" />
              <PricingFeature text="Suporte VIP 24h via WhatsApp" />
              <PricingFeature text="Bônus: Estratégia de Escala 10k/dia" />
              <PricingFeature text="Acesso antecipado a novos produtos do fornecedor da shopee" />
              <PricingFeature text="Acesso Antecipado a Novas Ferramentas" />
              <PricingFeature text="Comunidade Exclusiva de Networking" />
              <PricingFeature text="Economia Real de mais de R$ 1.500 no ano" />
            </ul>
            <a 
              href="https://go.ironpayapp.com.br/vmqrl1zjsp?affh=n7w1yeqiob" 
              className="w-full py-4 rounded-xl neon-gradient text-dark-bg font-bold shadow-lg hover:scale-105 transition-transform text-center"
            >
              GARANTIR ACESSO VITALÍCIO
            </a>
          </div>
        </div>

        <div className="text-center mt-12 space-y-4">
          <p className="text-sm font-bold text-yellow-500 uppercase tracking-widest animate-pulse">
            ⚠️ Oferta pode sair do ar a qualquer momento
          </p>
          <p className="text-xs text-white/40">Garantia total de 7 dias | Acesso imediato após confirmação</p>
        </div>
      </div>
    </section>
  );
}

function PricingFeature({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3">
      <CheckCircle2 className="w-5 h-5 text-brand-green flex-shrink-0" />
      <span className="text-white/80 text-sm">{text}</span>
    </li>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Lucas M.", role: <span>Vendedor <span className="text-shopee-orange">Shopee</span></span>, content: "Isso aqui é literalmente um atalho, absurdo. Consegui achar 3 produtos vencedores em uma tarde." },
    { name: "Amanda Silva", role: "Iniciante", content: "Comecei sem saber nada e em 3 dias já fiz minhas primeiras vendas. A interface é muito fácil de usar." },
    { name: "Rafael Costa", role: "Top Player", content: "O Apex Shop é o meu braço direito. Os dados de faturamento real mudaram meu jogo completamente." }
  ];

  return (
    <section className="py-32 bg-dark-card/50">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-20">Quem usa, aprova.</h2>
        <div className="grid lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="p-8 rounded-2xl glass-card flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4 text-brand-green">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-lg italic text-white/80 leading-relaxed">"{r.content}"</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/20 border border-brand-green/40 flex items-center justify-center font-bold">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-bold">{r.name}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest font-bold">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Preciso ter experiência?", a: "Absolutamente não. O sistema foi desenhado para ser intuitivo e mostramos o passo a passo de como ler os dados." },
    { q: "Funciona para iniciantes?", a: "Sim! Na verdade, é a melhor forma de começar, pois evita que você gaste tempo e dinheiro com produtos errados." },
    { q: "Como acesso o sistema?", a: "Logo após o pagamento, você recebe um e-mail com as suas credenciais de acesso imediato à plataforma cloud." },
    { q: "Tem garantia?", a: "Sim, oferecemos 7 dias de garantia total. Se você não gostar do sistema, devolvemos seu dinheiro sem burocracia." }
  ];

  return (
    <section id="faq" className="py-32">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="font-display text-4xl font-bold text-center mb-16">Dúvidas Frequentes</h2>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <FAQItem key={i} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a }: { q: string, a: string, key?: any }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex justify-between items-center text-left"
      >
        <span className="font-bold">{q}</span>
        <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 pb-6 text-white/50 text-sm leading-relaxed"
          >
            {a}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FinalCTA() {
  return (
    <section className="py-32 px-6">
      <div className="container mx-auto max-w-6xl relative">
        <div className="neon-gradient p-1 rounded-[2.5rem] overflow-hidden">
          <div className="bg-dark-bg rounded-[2.3rem] p-12 md:p-24 text-center overflow-hidden relative">
            {/* Inner Glows */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,255,133,0.1),transparent)] pointer-events-none" />
            
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 relative z-10">
              Ou você continua tentando no escuro… <br />
              <span className="text-brand-green">ou começa com vantagem hoje</span>
            </h2>
            
            <motion.a 
              href="#pricing"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-12 py-6 rounded-2xl neon-gradient text-dark-bg font-black text-xl shadow-[0_0_30px_rgba(0,255,133,0.4)] relative z-10 cursor-pointer"
            >
              COMEÇAR AGORA
            </motion.a>
            
            <div className="mt-12 text-sm text-white/40 relative z-10">
              Junte-se a +3.000 vendedores que já estão lucrando.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="font-display text-xl font-bold tracking-tight">APEX <span className="text-shopee-orange">SHOP</span></span>
        </div>
        <p className="text-white/30 text-xs max-w-md mx-auto mb-12">
          Apex Shop é um software independente e não possui vínculo direto com a <span className="text-shopee-orange">Shopee</span>. 
          Os resultados variam de acordo com o empenho e execução de cada usuário.
        </p>
        <div className="flex justify-center gap-8 text-xs font-bold text-white/50 uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">POLÍTICAS</a>
          <a href="#" className="hover:text-white transition-colors">CONTATO</a>
          <a href="#" className="hover:text-white transition-colors">SUPORTE</a>
        </div>
        <div className="mt-12 pt-12 border-t border-white/5 text-[10px] text-white/20 uppercase tracking-[0.2em]">
          © 2024 APEX SHOP. TODOS OS DIREITOS RESERVADOS.
        </div>
      </div>
    </footer>
  );
}
