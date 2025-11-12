"use client";
import React, { useState, useEffect } from 'react';
import { Sun, Leaf, TrendingUp, DollarSign, Users, ArrowRight, Menu, X } from 'lucide-react';

export default function EcoInovaInstitucional() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const valores = [
    {
      icon: <Leaf className="w-12 h-12" />,
      titulo: "Sustentabilidade",
      descricao: "Compromisso com o meio ambiente em cada projeto"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      titulo: "Inovação",
      descricao: "Tecnologia de ponta para soluções eficientes"
    },
    {
      icon: <Users className="w-12 h-12" />,
      titulo: "Transparência",
      descricao: "Comunicação clara e honesta com nossos clientes"
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      titulo: "Custo-benefício",
      descricao: "Soluções acessíveis sem comprometer a qualidade"
    }
  ];

  const equipe = [
    {
      nome: "Maria Silva",
      cargo: "CEO & Fundadora",
      foto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      descricao: "15 anos em energia renovável"
    },
    {
      nome: "João Santos",
      cargo: "CTO",
      foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      descricao: "Especialista em sistemas fotovoltaicos"
    },
    {
      nome: "Ana Costa",
      cargo: "CFO",
      foto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
      descricao: "MBA em Finanças Sustentáveis"
    },
    {
      nome: "Carlos Oliveira",
      cargo: "Diretor de Operações",
      foto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
      descricao: "Engenheiro com 10 anos de experiência"
    }
  ];

  const timeline = [
    { ano: "2020", evento: "Fundação da EcoInova com a missão de democratizar energia solar" },
    { ano: "2021", evento: "Primeiros 100 projetos residenciais instalados" },
    { ano: "2023", evento: "Expansão para soluções comerciais e empresariais" },
    { ano: "2024", evento: "Mais de 1.000 famílias utilizando energia limpa" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sun className="w-8 h-8 text-amber-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-green-600 bg-clip-text text-transparent">
                EcoInova
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#manifesto" className="text-gray-700 hover:text-green-600 transition">Início</a>
              <a href="#historia" className="text-gray-700 hover:text-green-600 transition">Nossa História</a>
              <a href="#valores" className="text-gray-700 hover:text-green-600 transition">Valores</a>
              <a href="#equipe" className="text-gray-700 hover:text-green-600 transition">Equipe</a>
              <button className="bg-gradient-to-r from-amber-500 to-green-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition transform hover:scale-105">
                Contato
              </button>
            </div>

            <button 
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a href="#manifesto" className="block text-gray-700 hover:text-green-600">Início</a>
              <a href="#historia" className="block text-gray-700 hover:text-green-600">Nossa História</a>
              <a href="#valores" className="block text-gray-700 hover:text-green-600">Valores</a>
              <a href="#equipe" className="block text-gray-700 hover:text-green-600">Equipe</a>
            </div>
          )}
        </nav>
      </header>

      {/* Hero/Manifesto Section */}
      <section id="manifesto" className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8">
            <div className="inline-block">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-transparent"></div>
                <Sun className="w-16 h-16 text-amber-500 animate-pulse" />
                <div className="w-20 h-1 bg-gradient-to-l from-green-600 to-transparent"></div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-amber-600 to-green-600 bg-clip-text text-transparent">
                Democratizando
              </span>
              <br />
              <span className="text-gray-800">o Acesso à Energia Limpa</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Nossa missão é tornar a energia solar acessível para todos os brasileiros, 
              construindo um futuro mais sustentável e econômico.
            </p>

            <div className="bg-gradient-to-r from-green-50 to-amber-50 rounded-2xl p-8 max-w-4xl mx-auto border border-green-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-600" />
                Nossa Visão para 2030
              </h2>
              <p className="text-lg text-gray-700">
                Ser líder em soluções de energia solar residencial no Brasil, 
                transformando a forma como as pessoas consomem energia.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
              <button className="group bg-gradient-to-r from-amber-500 to-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition transform hover:scale-105 flex items-center gap-2">
                Faça um Orçamento Gratuito
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </button>
              <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-50 transition">
                Conheça Nossas Soluções
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* História Section */}
      <section id="historia" className="py-20 px-6 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">
            Nossa Jornada
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
            Desde 2020, temos trabalhado incansavelmente para levar energia limpa 
            e acessível para lares e negócios em todo o Brasil.
          </p>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-amber-500 to-green-600 hidden md:block"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div 
                  key={index} 
                  className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
                      <span className="inline-block bg-gradient-to-r from-amber-500 to-green-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-3">
                        {item.ano}
                      </span>
                      <p className="text-gray-700 text-lg">{item.evento}</p>
                    </div>
                  </div>
                  
                  <div className="hidden md:block w-4 h-4 bg-amber-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Valores Section */}
      <section id="valores" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">
            Nossos Valores
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
            Princípios que guiam cada decisão e projeto da EcoInova
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valores.map((valor, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-green-50 to-amber-50 p-8 rounded-2xl hover:shadow-2xl transition transform hover:scale-105 border border-green-100"
              >
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mb-6 text-green-600 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-green-600 group-hover:text-white transition shadow-lg">
                  {valor.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {valor.titulo}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {valor.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe Section */}
      <section id="equipe" className="py-20 px-6 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">
            Conheça Nosso Time
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
            Profissionais apaixonados por energia limpa e sustentabilidade
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {equipe.map((membro, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition transform hover:scale-105"
              >
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={membro.foto} 
                    alt={membro.nome}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {membro.nome}
                  </h3>
                  <p className="text-green-600 font-semibold mb-2">
                    {membro.cargo}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {membro.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-amber-500 to-green-600">
        <div className="container mx-auto max-w-4xl text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto para Fazer a Diferença?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Junte-se a mais de 1.000 famílias que já economizam e contribuem 
            para um planeta mais sustentável.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition transform hover:scale-105 flex items-center justify-center gap-2">
              Solicitar Orçamento
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition">
              Falar com Especialista
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sun className="w-8 h-8 text-amber-500" />
                <span className="text-2xl font-bold">EcoInova</span>
              </div>
              <p className="text-gray-400">
                Democratizando o acesso à energia limpa no Brasil desde 2020.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#manifesto" className="hover:text-amber-500 transition">Início</a></li>
                <li><a href="#historia" className="hover:text-amber-500 transition">Nossa História</a></li>
                <li><a href="#valores" className="hover:text-amber-500 transition">Valores</a></li>
                <li><a href="#equipe" className="hover:text-amber-500 transition">Equipe</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li>contato@ecoinova.com.br</li>
                <li>(11) 9999-9999</li>
                <li>São Paulo, SP</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 EcoInova Ltda. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}