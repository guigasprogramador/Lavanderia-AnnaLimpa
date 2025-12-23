
import React, { useState, useEffect } from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Star,
  Truck,
  Clock,
  CheckCircle,
  Instagram,
  Facebook,
  Mail,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Calendar,
  Layers
} from 'lucide-react';
import { BUSINESS_INFO, UNITS, PROMOTIONS, TESTIMONIALS } from './constants';

import logo from './assets/logo.png';
import heroImage from './assets/hero.png';

// Official Annalimpa Logo
const LOGO_DATA_URL = logo;

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement> | null, href: string) => {
    if (e) e.preventDefault();
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetId = href.replace('#', '');
      const elem = document.getElementById(targetId);
      if (elem) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elemRect = elem.getBoundingClientRect().top;
        const elemPosition = elemRect - bodyRect;
        const offsetPosition = elemPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    setIsMenuOpen(false);
  };

  const menuItems = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Pacotes', href: '#pacotes' },
    { name: 'Promoções', href: '#promos' },
    { name: 'Unidades', href: '#unidades' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" onClick={(e) => scrollToSection(e, '#')} className="flex items-center group">
          {/* Integrated Official Logo */}
          <img
            src={LOGO_DATA_URL}
            alt="Annalimpa Lavanderia"
            className={`${isScrolled ? 'h-14' : 'h-20'} w-auto transition-all duration-300 transform group-hover:scale-105`}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className={`text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer ${isScrolled ? 'text-annalimpa-blue hover:text-blue-600' : 'text-annalimpa-blue hover:text-blue-800 drop-shadow-sm'}`}
            >
              {item.name}
            </a>
          ))}
          <a
            href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=Olá,%20gostaria%20de%20pedir%20um%20delivery!`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-full flex items-center space-x-2 transition-all shadow-lg hover:scale-105 active:scale-95"
          >
            <MessageSquare size={18} />
            <span className="text-sm font-bold">Pedir Delivery</span>
          </a>
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden text-annalimpa-blue p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t p-6 flex flex-col space-y-5 animate-in fade-in slide-in-from-top-4 duration-300 shadow-2xl">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-xl font-bold text-annalimpa-blue border-b border-gray-50 pb-3"
            >
              {item.name}
            </a>
          ))}
          <a
            href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=Olá,%20gostaria%20de%20pedir%20um%20delivery!`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white p-5 rounded-2xl flex items-center justify-center space-x-3 text-xl font-bold shadow-lg"
          >
            <MessageSquare size={26} />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 bg-gradient-to-br from-blue-50 via-white to-blue-50 overflow-hidden">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="z-10 py-12 md:py-0">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Truck size={16} />
            <span>A mais completa lavanderia delivery de Brasília</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-annalimpa-blue mb-6 leading-tight">
            Sua vida mais leve, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-900">suas roupas impecáveis.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
            Atendemos {BUSINESS_INFO.regions.join(', ')} e outras regiões.
            Mais de 30 anos cuidando de quem você ama com tecnologia e carinho.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=Olá,%20gostaria%20de%20receber%20a%20Tabela%20de%20Preços!`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-annalimpa-blue text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl hover:-translate-y-1 text-center flex items-center justify-center"
            >
              Ver Tabela de Preços
            </a>
            <a
              href="#sobre"
              onClick={(e) => {
                e.preventDefault();
                const elem = document.getElementById('sobre');
                if (elem) {
                  const offset = 80;
                  const bodyRect = document.body.getBoundingClientRect().top;
                  const elemRect = elem.getBoundingClientRect().top;
                  const elemPosition = elemRect - bodyRect;
                  const offsetPosition = elemPosition - offset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
              className="bg-white text-annalimpa-blue border-2 border-annalimpa-blue px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all text-center flex items-center justify-center"
            >
              Saiba Mais
            </a>
          </div>

          <div className="mt-10 p-5 bg-yellow-50 border border-yellow-200 rounded-2xl text-sm text-yellow-800 flex items-start space-x-4 max-w-md shadow-sm">
            <Clock className="shrink-0 mt-1 text-yellow-600" size={20} />
            <p className="leading-relaxed"><strong>Aviso:</strong> Delivery disponível a partir de 5 peças + taxas de coleta por região. Consulte-nos para valores exatos.</p>
          </div>
        </div>

        <div className="relative">
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
            <img
              src={heroImage}
              alt="Lavanderia Service"
              className="w-full h-full object-cover block"
            />
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-annalimpa-yellow rounded-full -z-0 opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-annalimpa-blue rounded-full -z-0 opacity-10"></div>

          <div className="absolute bottom-10 -right-6 bg-white p-6 rounded-2xl shadow-2xl z-20 flex items-center space-x-4 border border-gray-100 transform hover:scale-105 transition-transform">
            <div className="bg-green-100 p-3 rounded-full text-green-600">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Entregas hoje</p>
              <p className="text-xl font-extrabold text-gray-900">42 Roupas limpas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features: React.FC = () => {
  const features = [
    { icon: <Truck />, title: "Delivery Ágil", desc: "Coletamos e entregamos na porta da sua casa com pontualidade." },
    { icon: <Clock />, title: "30 Anos", desc: "Tradição e excelência cuidando das suas peças em Brasília." },
    { icon: <Star />, title: "Alta Qualidade", desc: "Lavagem a seco e à água com tecnologia de ponta e cuidado manual." }
  ];

  return (
    <section id="sobre" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-10 rounded-[2.5rem] bg-gray-50 hover:bg-blue-50 transition-all duration-300 group border border-transparent hover:border-blue-100 shadow-sm hover:shadow-xl">
              <div className="w-16 h-16 bg-annalimpa-blue text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-annalimpa-yellow group-hover:text-annalimpa-blue transition-all shadow-lg">
                {React.cloneElement(f.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-annalimpa-blue">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Promotions: React.FC = () => {
  return (
    <section id="promos" className="py-24 bg-gray-50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2 block">Vantagens exclusivas</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-annalimpa-blue mt-2">Nossas Promoções</h2>
          </div>
          <p className="text-gray-500 max-w-xs mt-6 md:mt-0 font-medium leading-relaxed">Confira os benefícios especiais disponíveis em nossas unidades de balcão.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {PROMOTIONS.map((promo, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-[2.5rem] bg-white shadow-2xl hover:shadow-3xl transition-all h-[450px]">
              <img src={promo.image} alt={promo.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 text-white w-full">
                {promo.oldPrice && (
                  <span className="line-through text-white/60 text-xl mb-1 block font-medium">{promo.oldPrice}</span>
                )}
                <div className="flex items-end space-x-4 mb-5">
                  <h3 className="text-3xl md:text-4xl font-bold">{promo.title}</h3>
                  {promo.price && <span className="text-4xl md:text-5xl font-black text-annalimpa-yellow drop-shadow-lg">{promo.price}</span>}
                </div>
                <p className="text-white/90 mb-8 max-w-sm text-lg leading-relaxed">{promo.description}</p>
                <a
                  href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=Olá,%20tenho%20interesse%20na%20promoção:%20${encodeURIComponent(promo.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-annalimpa-yellow text-annalimpa-blue px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-xl inline-block"
                >
                  {promo.ctaText}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesGrid: React.FC = () => {
  const services = [
    { title: "Lavagem Social", icon: <Layers size={40} />, desc: "Camisas, ternos e calças com acabamento de alfaiataria impecável." },
    { title: "Cama, Mesa e Banho", icon: <Calendar size={40} />, desc: "Lençóis, edredons e toalhas higienizados com suavidade." },
    { title: "Tapetes e Carpetes", icon: <MapPin size={40} />, desc: "Limpeza profunda especializada para tapetes nacionais e importados." },
    { title: "Sofás e Estofados", icon: <CheckCircle size={40} />, desc: "Renovação completa e remoção de ácaros no conforto do seu lar." }
  ];

  return (
    <section id="servicos" className="py-24 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-annalimpa-blue mb-6">Nossos Serviços</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-xl font-medium">Oferecemos cuidado profissional especializado para cada tipo de tecido.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {services.map((s, i) => (
            <div key={i} className="text-center group p-6 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-24 h-24 bg-blue-50 text-annalimpa-blue rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-annalimpa-blue group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-2xl">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-medium">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Packages: React.FC = () => {
  return (
    <section id="pacotes" className="py-24 bg-annalimpa-blue text-white overflow-hidden relative scroll-mt-24">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[120px] opacity-20 -mr-64 -mt-64"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Assinatura Mensal Annalimpa</h2>
            <p className="text-blue-100 text-xl mb-10 leading-relaxed font-medium">
              Simplifique sua rotina com nossos pacotes mensais.
              Ideal para quem busca praticidade máxima e roupas prontas toda semana.
            </p>
            <ul className="space-y-6 mb-12">
              {["Preços exclusivos por peça", "Coleta e entrega agendadas", "Cuidado Premium garantido", "Facilidade no pagamento"].map((item, i) => (
                <li key={i} className="flex items-center space-x-4">
                  <div className="bg-annalimpa-yellow text-annalimpa-blue p-1.5 rounded-full shadow-lg">
                    <CheckCircle size={20} />
                  </div>
                  <span className="text-xl font-semibold">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=Olá,%20tenho%20interesse%20nos%20Pacotes%20Mensais!`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-annalimpa-yellow text-annalimpa-blue px-12 py-5 rounded-[2rem] font-black text-2xl hover:scale-105 transition-transform shadow-2xl active:scale-95 inline-block"
            >
              Conhecer Pacotes
            </a>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-[3rem] p-10 border border-white/10 shadow-3xl">
            <img
              src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&q=80&w=800"
              alt="Lavanderia Profissional"
              className="rounded-[2rem] shadow-2xl mb-10 transform hover:rotate-1 transition-transform"
            />
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.2em] text-blue-300 mb-3 font-bold">A solução perfeita para</p>
              <h4 className="text-3xl font-bold mb-4">Famílias e Executivos</h4>
              <p className="text-blue-200 text-lg font-medium">Economize até 30% em relação às lavagens avulsas.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Units: React.FC = () => {
  return (
    <section id="unidades" className="py-24 bg-gray-50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-annalimpa-blue mb-6">Nossas Unidades</h2>
          <p className="text-gray-500 text-xl font-medium">Estamos estrategicamente localizados para melhor lhe atender.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {UNITS.map((unit, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all border border-gray-100 flex flex-col group">
              <div className="flex justify-between items-start mb-8">
                <div className="bg-blue-100 text-blue-800 px-5 py-2 rounded-full text-sm font-black uppercase tracking-widest">
                  {unit.type}
                </div>
                <div className="text-annalimpa-blue bg-blue-50 p-3 rounded-2xl group-hover:bg-annalimpa-blue group-hover:text-white transition-colors shadow-sm">
                  <MapPin size={28} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">{unit.name}</h3>
              <p className="text-gray-500 mb-8 flex-grow text-lg font-medium">{unit.address}</p>
              <div className="space-y-4 mb-10">
                {unit.phones.map((phone, pi) => (
                  <div key={pi} className="flex items-center space-x-4 text-annalimpa-blue font-bold text-lg">
                    <Phone size={22} className="text-annalimpa-blue" />
                    <a href={`tel:${phone.replace(/\D/g, '')}`} className="hover:underline">{phone}</a>
                  </div>
                ))}
              </div>
              <a
                href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=Olá,%20gostaria%20de%20falar%20com%20a%20${encodeURIComponent(unit.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 transition-all shadow-lg active:scale-95"
              >
                <MessageSquare size={24} />
                <span>WhatsApp Unidade</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-28 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-20 text-annalimpa-blue">Depoimentos dos Clientes</h2>
        <div className="max-w-5xl mx-auto relative px-16">
          <div className="bg-blue-50 p-16 md:p-24 rounded-[4rem] relative overflow-hidden shadow-inner border border-blue-100/50">
            <div className="absolute top-0 left-0 text-blue-200 opacity-30 p-10 transform -translate-x-6 -translate-y-6">
              <Star size={160} fill="currentColor" />
            </div>
            <div className="relative z-10">
              <div className="flex justify-center space-x-2 mb-10">
                {[...Array(5)].map((_, i) => <Star key={i} size={30} className="text-annalimpa-yellow fill-current drop-shadow-sm" />)}
              </div>
              <p className="text-2xl md:text-4xl italic text-gray-700 mb-12 leading-relaxed font-medium">
                "{TESTIMONIALS[active].text}"
              </p>
              <div className="w-16 h-1 bg-annalimpa-yellow mx-auto mb-6"></div>
              <h4 className="text-2xl font-black text-annalimpa-blue tracking-wide">{TESTIMONIALS[active].name}</h4>
            </div>
          </div>

          <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-2xl p-5 rounded-full text-annalimpa-blue hover:bg-annalimpa-yellow transition-all border border-gray-100 active:scale-90 group">
            <ChevronLeft size={40} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-2xl p-5 rounded-full text-annalimpa-blue hover:bg-annalimpa-yellow transition-all border border-gray-100 active:scale-90 group">
            <ChevronRight size={40} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const ContactCTA: React.FC = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="bg-annalimpa-yellow rounded-[4rem] p-12 md:p-24 flex flex-col lg:grid lg:grid-cols-2 gap-16 items-center shadow-3xl overflow-hidden relative">
          <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-white/30 rounded-full blur-[80px]"></div>

          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-black text-annalimpa-blue mb-8 leading-tight">Ficou com alguma dúvida?</h2>
            <p className="text-2xl text-blue-900 font-bold max-w-lg mb-12 leading-relaxed opacity-90">
              Nossa equipe está preparada para lhe atender com rapidez e tirar todas as suas dúvidas agora mesmo.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a
                href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}`}
                className="bg-green-600 text-white px-10 py-5 rounded-[2rem] font-black text-xl flex items-center justify-center space-x-4 hover:bg-green-700 transition-all shadow-2xl hover:scale-105 active:scale-95"
              >
                <MessageSquare size={30} />
                <span>Falar no WhatsApp</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.mainPhone.replace(/\D/g, '')}`}
                className="bg-annalimpa-blue text-white px-10 py-5 rounded-[2rem] font-black text-xl flex items-center justify-center space-x-4 hover:bg-blue-800 transition-all shadow-2xl hover:scale-105 active:scale-95"
              >
                <Phone size={30} />
                <span>Ligar Agora</span>
              </a>
            </div>
          </div>

          <div className="relative z-10 w-full">
            <div className="bg-white p-6 rounded-[3rem] shadow-3xl transform rotate-2 hover:rotate-0 transition-all duration-700 group">
              <img
                src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&q=80&w=800"
                alt="Atendimento ao Cliente"
                className="rounded-[2rem] w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="absolute -top-10 -left-10 bg-annalimpa-blue text-white p-8 rounded-[2rem] shadow-2xl hidden md:block animate-bounce-slow">
              <p className="text-3xl font-black italic">Annalimpa</p>
              <p className="text-sm font-bold uppercase tracking-widest mt-1 opacity-80 text-annalimpa-yellow">Desde 1994</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div>
            {/* Logo Footer - Use Official Logo */}
            <div className="mb-10">
              <img src={LOGO_DATA_URL} alt="Annalimpa Logo" className="h-28 w-auto drop-shadow-xl" />
            </div>
            <p className="text-gray-500 font-bold text-lg mb-10 leading-relaxed">
              {BUSINESS_INFO.history}
            </p>
            <div className="flex space-x-5">
              <a href="https://www.instagram.com/annalimpa" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-blue-50 text-annalimpa-blue rounded-[1.25rem] flex items-center justify-center hover:bg-annalimpa-blue hover:text-white transition-all transform hover:rotate-6 shadow-sm"><Instagram size={28} /></a>
              <a href="https://www.facebook.com/annalimpa" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-blue-50 text-annalimpa-blue rounded-[1.25rem] flex items-center justify-center hover:bg-annalimpa-blue hover:text-white transition-all transform hover:rotate-6 shadow-sm"><Facebook size={28} /></a>
              <a href={`mailto:${BUSINESS_INFO.email}`} className="w-14 h-14 bg-blue-50 text-annalimpa-blue rounded-[1.25rem] flex items-center justify-center hover:bg-annalimpa-blue hover:text-white transition-all transform hover:rotate-6 shadow-sm"><Mail size={28} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 text-annalimpa-blue uppercase tracking-[0.15em]">Serviços</h4>
            <ul className="space-y-5 text-gray-500 font-bold text-lg">
              <li><a href="#servicos" className="hover:text-annalimpa-blue transition-all inline-block hover:translate-x-2">Delivery Express</a></li>
              <li><a href="#servicos" className="hover:text-annalimpa-blue transition-all inline-block hover:translate-x-2">Tapetes e Carpetes</a></li>
              <li><a href="#servicos" className="hover:text-annalimpa-blue transition-all inline-block hover:translate-x-2">Sofás e Estofados</a></li>
              <li><a href="#servicos" className="hover:text-annalimpa-blue transition-all inline-block hover:translate-x-2">Lavagem a Seco</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 text-annalimpa-blue uppercase tracking-[0.15em]">Institucional</h4>
            <ul className="space-y-5 text-gray-500 font-bold text-lg">
              <li><a href="#sobre" className="hover:text-annalimpa-blue transition-all inline-block hover:translate-x-2">Quem Somos</a></li>
              <li><a href="#pacotes" className="hover:text-annalimpa-blue transition-all inline-block hover:translate-x-2">Assinatura Mensal</a></li>
              <li><a href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=Olá,%20gostaria%20de%20ver%20a%20Tabela%20de%20Preços`} target="_blank" rel="noopener noreferrer" className="hover:text-annalimpa-blue transition-all inline-block hover:translate-x-2">Tabela de Preços</a></li>
              <li><a href={`mailto:${BUSINESS_INFO.email}?subject=Trabalhe%20Conosco`} className="hover:text-annalimpa-blue transition-all inline-block hover:translate-x-2">Trabalhe Conosco</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 text-annalimpa-blue uppercase tracking-[0.15em]">Fale Conosco</h4>
            <ul className="space-y-6 text-gray-500 font-bold text-lg">
              <li className="flex items-center space-x-4">
                <div className="p-3 bg-blue-50 rounded-xl text-annalimpa-blue">
                  <Phone size={24} />
                </div>
                <span>{BUSINESS_INFO.mainPhone}</span>
              </li>
              <li className="flex items-center space-x-4 text-green-600">
                <div className="p-3 bg-green-50 rounded-xl">
                  <MessageSquare size={24} />
                </div>
                <span className="font-black">{BUSINESS_INFO.whatsapp}</span>
              </li>
              <li className="flex items-center space-x-4 break-all">
                <div className="p-3 bg-blue-50 rounded-xl text-annalimpa-blue">
                  <Mail size={24} />
                </div>
                <span className="text-base">{BUSINESS_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-12 mt-12 grid md:grid-cols-3 gap-8">
          {UNITS.map((u, i) => (
            <div key={i} className="text-sm p-6 bg-gray-50 rounded-[2rem] hover:bg-blue-50 transition-all group shadow-sm">
              <p className="font-black text-annalimpa-blue text-base mb-2">{u.name}</p>
              <div className="text-gray-500 mt-1 flex flex-col font-bold">
                {u.phones.map((p, idx) => <span key={idx}>{p}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-gray-400 text-sm mt-16 border-t border-gray-50 pt-12 font-bold uppercase tracking-widest opacity-60">
          &copy; {new Date().getFullYear()} Annalimpa Lavanderia. Tradição e Excelência desde 1994.
        </div>
      </div>
    </footer>
  );
};

const FloatingWhatsApp: React.FC = () => (
  <a
    href={`https://wa.me/55${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}`}
    className="fixed bottom-10 right-10 z-50 bg-green-500 text-white p-5 rounded-full shadow-[0_20px_50px_rgba(34,197,94,0.4)] hover:scale-110 active:scale-95 transition-all flex items-center space-x-4 group overflow-hidden"
    target="_blank"
    rel="noopener noreferrer"
  >
    <MessageSquare size={36} className="relative z-10" />
    <span className="max-w-0 group-hover:max-w-xs transition-all duration-700 font-black text-xl whitespace-nowrap overflow-hidden relative z-10">Delivery Já</span>
    <div className="absolute inset-0 bg-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
  </a>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-annalimpa-yellow selection:text-annalimpa-blue bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <Promotions />
        <ServicesGrid />
        <Packages />
        <Units />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
