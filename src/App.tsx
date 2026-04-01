/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  MessageCircle, 
  Facebook, 
  ArrowRight, 
  Layout, 
  Palette, 
  Smartphone, 
  Megaphone,
  Send,
  Loader2
} from "lucide-react";

const PROJECTS = [
  {
    title: "Portfólio Web - Designer Gráfico",
    category: "Website / Portfólio",
    description: "Site profissional com galeria interativa e otimização para dispositivos móveis.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800&h=600",
    icon: <Layout className="w-6 h-6" />
  },
  {
    title: "Landing Page - Social Media Pro",
    category: "Website / Portfólio",
    description: "Página de vendas focada em conversão para serviços de gestão de redes sociais.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800&h=600",
    icon: <Smartphone className="w-6 h-6" />
  },
  {
    title: "Site Galeria - Fotografia de Eventos",
    category: "Website / Portfólio",
    description: "Portfólio minimalista com carregamento rápido de imagens em alta resolução.",
    image: "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&q=80&w=800&h=600",
    icon: <Layout className="w-6 h-6" />
  },
  {
    title: "Portfólio Interativo - Ilustrador Digital",
    category: "Website / Portfólio",
    description: "Apresentação criativa e moderna para destacar obras de arte digital.",
    image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800&h=600",
    icon: <Palette className="w-6 h-6" />
  }
];

const BENEFITS = [
  "Visual profissional",
  "Entrega rápida",
  "Pronto para clientes",
  "Design moderno"
];

const TESTIMONIALS = [
  {
    name: "António",
    role: "Designer Gráfico",
    content: "O Sílvio transformou completamente a forma como apresento meu trabalho. Consegui 3 novos clientes na primeira semana com o novo portfólio!",
    avatar: "https://picsum.photos/seed/antonio/100/100"
  },
  {
    name: "Albuquerque",
    role: "Fotógrafo",
    content: "Excelente trabalho! O site é rápido, moderno e passa exatamente a confiança que eu precisava para fechar contratos de alto valor.",
    avatar: "https://picsum.photos/seed/albuquerque/100/100"
  },
  {
    name: "Anair",
    role: "Social Media",
    content: "Finalmente tenho um lugar profissional para mostrar meus resultados. O processo foi super rápido e o design ficou impecável.",
    avatar: "https://picsum.photos/seed/anair/100/100"
  },
  {
    name: "Sabino",
    role: "Ilustrador Digital",
    content: "Recomendo a todos! O Sílvio entende o que o mercado busca e cria portfólios que realmente destacam o nosso talento.",
    avatar: "https://picsum.photos/seed/sabino/100/100"
  }
];

export default function App() {
  const whatsappLink = "https://wa.me/244975818864";
  const facebookLink = "https://www.facebook.com/filho.de.langa.2025";

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setFormStatus('success');
    setFormData({ name: '', email: '', message: '' });
    
    // Reset status after 5 seconds
    setTimeout(() => setFormStatus('idle'), 5000);
  };

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-sans selection:bg-[#1E3A8A] selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tighter text-[#1E3A8A]">
            SÍLVIO DOMBAXE
          </span>
          <div className="flex gap-4">
            <a 
              href={facebookLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 hover:text-[#1E3A8A] transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#1E3A8A] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#1E3A8A]/90 transition-all"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9] mb-6">
              Transformo seu trabalho em um <span className="text-[#1E3A8A]">portfólio</span> que vende
            </h1>
            <p className="text-2xl md:text-3xl font-medium text-gray-600 mb-4">
              Portfólios profissionais por apenas <span className="text-[#1E3A8A]">2000kz</span> <span className="text-sm line-through opacity-50 ml-2">15000kz</span>
            </p>
            <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
              Ajudo profissionais a conseguirem mais clientes com uma apresentação profissional, organizada e marcante.
            </p>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#1E3A8A] text-white px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform shadow-xl shadow-[#1E3A8A]/20"
            >
              👉 Quero meu portfólio
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-gray-50 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 leading-tight">
                Muitos profissionais são excelentes… mas não conseguem clientes
              </h2>
              <p className="text-xl text-gray-600 italic border-l-4 border-[#1E3A8A] pl-6">
                "Não por falta de talento, mas por falta de um portfólio profissional."
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <p className="text-gray-600 leading-relaxed">
                Você tem o talento, mas na hora de mostrar seu trabalho, falta aquela organização e impacto visual que fecha o contrato. Eu crio o portfólio que você precisa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">A Solução</h2>
          <p className="text-2xl text-gray-600 mb-12">
            Eu crio portfólios modernos, rápidos e profissionais prontos para impressionar qualquer cliente.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {BENEFITS.map((benefit, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-gray-50 border border-gray-100"
              >
                <CheckCircle2 className="w-8 h-8 text-[#1E3A8A]" />
                <span className="font-semibold text-sm">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-black tracking-tight mb-4 uppercase">TRABALHOS REALIZADOS</h2>
            <p className="text-gray-600">Confira alguns dos projetos que já desenvolvi para clientes e conceitos autorais.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-[#1E3A8A] text-sm font-bold uppercase tracking-widest mb-1">
                        {project.category}
                      </p>
                      <h3 className="text-2xl font-bold">{project.title}</h3>
                    </div>
                    <div className="bg-gray-100 p-3 rounded-full text-gray-400 group-hover:text-[#1E3A8A] group-hover:bg-[#1E3A8A]/10 transition-colors">
                      {project.icon}
                    </div>
                  </div>
                  <p className="text-gray-500 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black tracking-tight mb-4 uppercase">O QUE DIZEM OS CLIENTES</h2>
            <p className="text-gray-600">Confira o feedback de profissionais que já transformaram suas carreiras com um novo portfólio.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 flex flex-col justify-between"
              >
                <div className="mb-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-gray-600 italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#1E3A8A]/10"
                  />
                  <div>
                    <h4 className="font-bold text-[#1E3A8A]">{testimonial.name}</h4>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-24 px-6 bg-[#1E3A8A] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-6">OFERTA IRRESISTÍVEL</h2>
          <div className="bg-white/10 backdrop-blur-md p-12 rounded-[3rem] border border-white/20 mb-12">
            <p className="text-2xl mb-2">Portfólio completo por apenas</p>
            <div className="flex flex-col items-center justify-center mb-6">
              <span className="text-2xl line-through opacity-50 mb-1">15000kz</span>
              <div className="text-7xl font-black">2000kz</div>
            </div>
            <p className="text-lg font-medium bg-white text-[#1E3A8A] inline-block px-6 py-2 rounded-full">
              🔥 Oferta limitada para novos clientes
            </p>
          </div>
          
          <div className="space-y-8">
            <h3 className="text-3xl font-bold">Quer o teu portfólio hoje?</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-white text-[#1E3A8A] px-10 py-5 rounded-full text-xl font-black hover:scale-105 transition-transform"
              >
                <MessageCircle className="w-6 h-6" />
                Fala comigo no WhatsApp
              </a>
              <a 
                href={facebookLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white text-white px-10 py-5 rounded-full text-xl font-black hover:bg-white hover:text-[#1E3A8A] transition-all"
              >
                <Facebook className="w-6 h-6" />
                Facebook
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black tracking-tight mb-4">FALE COMIGO</h2>
            <p className="text-gray-600">Tem alguma dúvida ou quer iniciar seu projeto agora? Envie uma mensagem!</p>
          </div>

          <div className="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 border border-gray-100 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-[#1E3A8A] uppercase tracking-wider">Nome</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-[#1E3A8A] uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-[#1E3A8A] uppercase tracking-wider">Mensagem</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all resize-none"
                  placeholder="Como posso te ajudar?"
                />
              </div>
              
              <div className="flex flex-col items-center gap-4">
                <button
                  type="submit"
                  disabled={formStatus !== 'idle'}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#1E3A8A] text-white px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 shadow-lg shadow-[#1E3A8A]/20"
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Mensagem
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {formStatus === 'success' && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[#1E3A8A] font-bold flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Mensagem enviada com sucesso! Entrarei em contato em breve.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between gap-6 text-gray-400 text-sm">
          <p>© 2026 Sílvio Dombaxe. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-[#1E3A8A] transition-colors">WhatsApp</a>
            <a href={facebookLink} target="_blank" rel="noopener noreferrer" className="hover:text-[#1E3A8A] transition-colors">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
