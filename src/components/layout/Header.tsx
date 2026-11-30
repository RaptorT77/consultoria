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
          ? 'bg-brand-navy/95 backdrop-blur-md shadow-lg border-b border-brand-steel/30 py-3'
          : 'bg-brand-navy py-4 border-b border-white/10'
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
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-md px-1 py-0.5"
            aria-label="Director Consulting Group - Inicio"
          >
            {/* Logo Mark Icon / Placeholder Box */}
            <div className="w-10 h-10 rounded-md bg-white/10 border border-white/20 flex items-center justify-center p-1.5 transition-colors group-hover:border-brand-orange">
              <svg viewBox="0 0 40 40" className="w-full h-full fill-none" aria-hidden="true">
                <circle cx="20" cy="20" r="14" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="4 2" />
                <path d="M14 20h12M20 14v12" stroke="#E8721C" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="block text-white font-bold text-lg tracking-tight leading-tight group-hover:text-white/95">
                Director Consulting Group
              </span>
              <span className="block text-[10px] text-gray-300 font-mono tracking-wide uppercase">
                {SITE_METADATA.logoPlaceholder}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Navegación Principal">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm font-medium text-gray-200 hover:text-brand-orange transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand-orange rounded px-1.5 py-0.5"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="text-right text-xs text-gray-300 hidden 2xl:block">
              <div className="flex items-center gap-1.5 text-white font-semibold">
                <PhoneCall className="w-3.5 h-3.5 text-brand-orange" />
                <span>81-1692-9019</span>
              </div>
              <span className="text-[11px] text-gray-400">Monterrey / Planta México</span>
            </div>

            <Button
              variant="accent"
              size="md"
              onClick={() => handleNavClick('#contacto')}
            >
              Agendar Consulta Técnica
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-md"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-4 pt-4 border-t border-white/10 pb-4 space-y-3 animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="block text-base font-medium text-gray-100 hover:text-brand-orange py-1.5 px-2 rounded-md hover:bg-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2">
              <Button
                variant="accent"
                size="md"
                className="w-full justify-center"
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
