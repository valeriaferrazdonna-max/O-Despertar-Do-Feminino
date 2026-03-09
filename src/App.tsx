import { useState } from "react";
import { motion } from "motion/react";
import { 
  Calendar, 
  MapPin, 
  Waves, 
  Flame, 
  Heart, 
  Sparkles, 
  Users, 
  Coffee, 
  Music, 
  CheckCircle2, 
  CreditCard,
  Instagram,
  ChevronRight,
  Flower2,
  Wind,
  Sun,
  HelpCircle,
  MessageSquare,
  Menu,
  X
} from "lucide-react";

const testimonials = [
  {
    name: "Ana Paula",
    role: "Participante 2024",
    text: "Uma experiência que mudou minha forma de ver o mundo e a mim mesma. O acolhimento em Arraial é algo indescritível.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Mariana Silva",
    role: "Participante 2025",
    text: "Encontrei uma força que nem sabia que existia. As práticas de Kundalini e o Círculo de Energia foram transformadores.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Beatriz Costa",
    role: "Participante 2025",
    text: "O Hotel Boutique é maravilhoso, mas a conexão com as outras mulheres foi o que mais me marcou. Recomendo a todas.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  }
];

const faqs = [
  {
    question: "Preciso ter experiência prévia com meditação?",
    answer: "Não. Todas as práticas são guiadas e adaptadas para todos os níveis, desde iniciantes até quem já pratica há anos."
  },
  {
    question: "O que devo levar na mala?",
    answer: "Roupas leves e confortáveis para as práticas, biquíni, protetor solar, repelente e um agasalho leve para as noites. Enviaremos um checklist completo após a inscrição."
  },
  {
    question: "Como chego em Arraial d'Ajuda?",
    answer: "O aeroporto mais próximo é o de Porto Seguro (BPS). De lá, você pode pegar um transfer ou balsa para Arraial. Podemos indicar serviços de confiança."
  },
  {
    question: "As refeições atendem restrições alimentares?",
    answer: "Sim! Nossa gastronomia é pensada para ser inclusiva. Informe-nos suas restrições (vegano, sem glúten, etc.) no momento da inscrição."
  }
];

const activities = [
  { name: "Mesa Arcturiana", icon: Sparkles, desc: "Cura energética e harmonização profunda." },
  { name: "Círculo de Energia", icon: Users, desc: "Conexão e apoio mútuo em espaço seguro." },
  { name: "Fogueira Sagrada", icon: Flame, desc: "Ritual de purificação e liberação do passado." },
  { name: "Banho de Mar", icon: Waves, desc: "Limpeza profunda e renovação com a natureza." },
  { name: "Feminilidade Sagrada", icon: Flower2, desc: "Resgate da sua potência e essência feminina." },
  { name: "Meditação 'Da Pele para Dentro'", icon: Wind, desc: "Introspecção e conexão com a verdade interior." },
  { name: "Chacra do Coração", icon: Heart, desc: "Abertura para o amor incondicional e alegria." },
  { name: "Ovoterapia", icon: Sun, desc: "Prática ancestral de cura e realinhamento." },
  { name: "Kundalini Up", icon: Sparkles, desc: "Desperte sua energia vital e criativa." },
  { name: "Chacra Breathing", icon: Wind, desc: "Alinhamento dos centros de energia pela respiração." },
];

const included = [
  { title: "Hospedagem", desc: "3 noites em Hotel Boutique à beira-mar.", icon: Coffee },
  { title: "Gastronomia", desc: "Café da Manhã e Almoço nutritivos inclusos.", icon: Coffee },
  { title: "Celebração", desc: "Festa memorável da Nova Mulher para encerrar a jornada.", icon: Music },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre", href: "#sobre" },
    { name: "O que inclui", href: "#inclui" },
    { name: "Atividades", href: "#atividades" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Investimento", href: "#investimento" },
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-brand-olive/20 scroll-smooth">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-olive/10">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <a href="#home" className="text-2xl font-serif text-brand-olive italic">O Despertar</a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-brand-olive/70 hover:text-brand-olive transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.link/gatiyd"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-olive text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all"
            >
              Inscreva-se
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-brand-olive"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-brand-cream border-b border-brand-olive/10 p-4 space-y-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-lg font-serif text-brand-olive"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.link/gatiyd"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-brand-olive text-white px-6 py-3 rounded-full text-center font-medium"
            >
              Inscreva-se Agora
            </a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=2000" 
            alt="O Despertar do Feminino - Celebração em Arraial d'Ajuda" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/20 via-transparent to-brand-cream"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-olive font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
              Vivência para Mulheres
            </span>
            <h1 className="text-6xl md:text-8xl font-serif text-brand-olive mb-6 leading-tight">
              O Despertar <br /> <span className="italic">do Feminino</span>
            </h1>
            
            <div className="flex flex-wrap justify-center gap-6 text-brand-olive/80 mb-10">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">28 a 31 de maio de 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">Arraial d’Ajuda, Porto Seguro - BA</span>
              </div>
            </div>

            <motion.a
              href="https://wa.link/gatiyd"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-olive text-white px-10 py-4 rounded-full text-lg font-medium shadow-xl hover:bg-opacity-90 transition-all flex items-center gap-2 mx-auto w-fit"
            >
              Inscreva-se Agora
              <ChevronRight className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-32 px-4 bg-brand-cream">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-brand-olive mb-8 italic">
              Um refúgio para sua alma florescer
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Imagine-se em um refúgio paradisíaco, onde o tempo desacelera e sua alma encontra espaço para florescer. 
              Convidamos você para uma jornada profunda de autoconhecimento, cura e celebração da sua verdadeira essência.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Prepare-se para reconectar-se com sua força interior e resgatar sua energia vital. 
              Esta é a sua oportunidade de se permitir um tempo para si, nutrindo corpo, mente e espírito em um ambiente de total acolhimento e exclusividade.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Included Section */}
      <section id="inclui" className="py-32 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif text-brand-olive text-center mb-16">Sua Experiência Inclui</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {included.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="p-8 rounded-3xl bg-brand-cream/50 border border-brand-olive/10 text-center"
              >
                <div className="w-16 h-16 bg-brand-olive text-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif text-brand-olive mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="atividades" className="py-32 px-4 bg-brand-cream">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-brand-olive mb-4">Técnicas e Atividades</h2>
            <p className="text-brand-olive/60 uppercase tracking-widest text-sm">Programa cuidadosamente elaborado</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-white shadow-sm border border-brand-olive/5 flex items-start gap-4"
              >
                <div className="mt-1">
                  <activity.icon className="w-6 h-6 text-brand-olive" />
                </div>
                <div>
                  <h4 className="text-xl font-serif text-brand-olive mb-1">{activity.name}</h4>
                  <p className="text-sm text-gray-500">{activity.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-32 px-4 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-brand-olive mb-4 italic">Vozes que Floresceram</h2>
            <p className="text-brand-olive/60 uppercase tracking-widest text-sm">Relatos de quem já viveu essa jornada</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-brand-cream/30 p-8 rounded-[2rem] border border-brand-olive/5 relative"
              >
                <MessageSquare className="absolute top-6 right-8 w-8 h-8 text-brand-olive/10" />
                <p className="text-gray-700 italic mb-8 relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-olive/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif text-brand-olive font-bold">{t.name}</h4>
                    <p className="text-xs text-brand-olive/60 uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Section */}
      <section id="investimento" className="py-32 px-4 bg-brand-olive text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-12">Investimento</h2>
          
          <div className="mb-16">
            <span className="text-brand-cream/60 uppercase tracking-widest text-sm block mb-2">Valor Integral</span>
            <div className="text-6xl md:text-7xl font-serif mb-4">R$ 3.600,00</div>
            <p className="text-brand-cream/80 italic">Vagas limitadas para garantir exclusividade e acolhimento.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="w-6 h-6 text-brand-cream" />
                <h3 className="text-2xl font-serif">Financiamento Próprio</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-cream" />
                  <span>À vista</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-cream" />
                  <span>Até 3x no PIX (Março/Abril/Maio)</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-sm border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="w-6 h-6 text-brand-cream" />
                <h3 className="text-2xl font-serif">Infinit Pay</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-cream" />
                  <span>6 parcelas de R$ 664,23</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-cream" />
                  <span>10 parcelas de R$ 423,83</span>
                </li>
              </ul>
            </div>
          </div>

          <motion.a
            href="https://wa.link/gatiyd"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-16 bg-white text-brand-olive px-12 py-5 rounded-full text-xl font-medium shadow-2xl hover:bg-brand-cream transition-all inline-block"
          >
            Garantir Minha Vaga
          </motion.a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-4 bg-brand-cream">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <HelpCircle className="w-12 h-12 text-brand-olive mx-auto mb-4 opacity-20" />
            <h2 className="text-4xl font-serif text-brand-olive mb-4">Dúvidas Frequentes</h2>
            <p className="text-brand-olive/60">Tudo o que você precisa saber para sua jornada</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                className="group bg-white rounded-2xl border border-brand-olive/10 overflow-hidden"
              >
                <summary className="p-6 cursor-pointer flex items-center justify-between list-none">
                  <span className="font-serif text-xl text-brand-olive">{faq.question}</span>
                  <ChevronRight className="w-5 h-5 text-brand-olive transition-transform group-open:rotate-90" />
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-4 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <Flower2 className="w-16 h-16 text-brand-olive mx-auto mb-8 opacity-20" />
          <h2 className="text-5xl md:text-6xl font-serif text-brand-olive mb-8 leading-tight">
            Sua alma está pronta <br /> <span className="italic text-4xl md:text-5xl">para este despertar?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            As vagas são extremamente limitadas para garantir a profundidade e o acolhimento que você merece.
          </p>
          <motion.a
            href="https://wa.link/gatiyd"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-olive text-white px-12 py-5 rounded-full text-xl font-medium shadow-2xl hover:bg-opacity-90 transition-all inline-flex items-center gap-3"
          >
            Falar com Sandra no WhatsApp
            <ChevronRight className="w-6 h-6" />
          </motion.a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-brand-cream border-t border-brand-olive/10 text-center">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif text-brand-olive mb-4 italic">O Despertar do Feminino</h2>
          <p className="text-brand-olive/60 text-sm mb-8">Arraial d’Ajuda • Maio 2026</p>
          <div className="flex justify-center gap-6 mb-8">
            <motion.a 
              href="https://www.instagram.com/sandralocks_cocriadora/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-brand-olive/5 flex items-center justify-center text-brand-olive cursor-pointer hover:bg-brand-olive hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </motion.a>
            <motion.a 
              href="https://wa.link/gatiyd"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-brand-olive/5 flex items-center justify-center text-brand-olive cursor-pointer hover:bg-brand-olive hover:text-white transition-colors"
            >
              <Users className="w-5 h-5" />
            </motion.a>
          </div>
          <p className="text-xs text-gray-400">© 2026 O Despertar do Feminino. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
