import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, PhoneCall } from 'lucide-react';
import { Container } from './Container';
import { Button } from '../ui/Button';
import { SITE_METADATA } from '../../content/siteData';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Metodología', href: '#metodologia' },
    { name: 'Casos de Éxito', href: '#casos-de-exito' },
    { name: 'Industrias', href: '#industrias' },
    { name: 'Liderazgo', href: '#liderazgo' },
    { name: 'Capacidades', href: '#capacidades' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E5E5E5] py-3'
          : 'bg-white py-4 border-b border-[#E5E5E5]'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          {/* Brand Logo & Formal Name */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm px-1 py-0.5"
            aria-label="Director Consulting Group - Inicio"
          >
            {/* Minimal Logo Mark */}
            <div className="w-10 h-10 rounded-sm bg-black border border-black flex items-center justify-center p-1.5 transition-colors group-hover:border-brand-orange">
              <svg viewBox="0 0 40 40" className="w-full h-full fill-none" aria-hidden="true">
                <circle cx="20" cy="20" r="14" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="4 2" />
                <path d="M14 20h12M20 14v12" stroke="#FE3800" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="block text-[#111111] font-bold text-lg tracking-tight leading-tight group-hover:text-brand-orange transition-colors">
                Director Consulting Group
              </span>
              <span className="block text-[10px] text-gray-500 font-mono tracking-wider uppercase">
                {SITE_METADATA.logoPlaceholder}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8" aria-label="Navegación Principal">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-[11px] xl:text-xs font-bold uppercase tracking-[0.05em] text-[#111111] hover:text-brand-orange transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm px-1 py-0.5 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action CTA */}
          <div className="hidden sm:flex items-center gap-4 xl:gap-5">
            <div className="text-right text-xs text-gray-600 hidden xl:block">
              <div className="flex items-center gap-1.5 text-[#111111] font-bold">
                <PhoneCall className="w-3.5 h-3.5 text-brand-orange" />
                <span>81-1692-9019</span>
              </div>
              <span className="text-[10px] text-gray-500 uppercase tracking-wider">Monterrey / Planta México</span>
            </div>

            <Button
              variant="accent"
              size="sm"
              onClick={() => handleNavClick('#contacto')}
              className="rounded-sm text-xs xl:text-sm py-2 px-3 xl:px-4"
            >
              <span>Agendar Consulta</span>
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </Button>
          </div>

          {/* Mobile & Tablet Hamburger Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#111111] hover:text-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-[#E5E5E5] pb-4 space-y-2 animate-fade-in bg-white">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="block text-sm font-bold uppercase tracking-wider text-[#111111] hover:text-brand-orange py-2 px-3 rounded-sm hover:bg-black/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3">
              <Button
                variant="accent"
                size="md"
                className="w-full justify-center rounded-sm"
                onClick={() => handleNavClick('#contacto')}
              >
                Agendar Consulta Técnica
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
};
