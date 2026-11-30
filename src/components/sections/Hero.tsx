import React from 'react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { TraceableImage } from '../media/TraceableImage';
import { SITE_METADATA } from '../../content/siteData';
import { ChevronRight, ArrowDownRight, Award, Gauge } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative bg-[#000000] text-white pt-16 pb-20 md:py-28 overflow-hidden border-b border-[#222222]">
      {/* Subtle Technical Grid */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Executive Value Proposition in DM Sans */}
          <div className="lg:col-span-7 space-y-6 z-10">
            {/* HCAA Orange Accent Bar */}
            <div className="h-1 w-12 bg-brand-orange mb-2" />

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.05em] text-brand-orange">
                Director Consulting Group
              </span>
              <span className="text-gray-500">|</span>
              <span className="text-xs text-gray-300 font-mono flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-brand-orange" />
                Métricas de Planta Garantizadas
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.1]">
              {SITE_METADATA.tagline}
            </h1>

            <p className="text-base sm:text-lg text-gray-300 font-normal leading-relaxed max-w-2xl">
              {SITE_METADATA.description}
            </p>

            <div className="p-5 bg-white/[0.04] border-l-2 border-brand-orange rounded-r-sm backdrop-blur-xs text-sm text-gray-200 leading-relaxed border-t border-b border-r border-white/5">
              <strong className="text-white block font-bold mb-1 text-xs uppercase tracking-wider">
                Propuesta Técnica Integral:
              </strong>
              {SITE_METADATA.heroMission}
            </div>

            {/* CTAs matching HCAA .btn-primary and .btn-white */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                variant="accent"
                size="lg"
                onClick={() => scrollTo('#contacto')}
                className="rounded-sm font-bold tracking-wider uppercase"
              >
                Agendar Consulta Técnica
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>

              <button
                onClick={() => scrollTo('#servicios')}
                className="btn-hcaa-white-ghost"
              >
                <span>Explorar Servicios</span>
                <ArrowDownRight className="w-4 h-4 ml-1.5" />
              </button>
            </div>

            {/* Trust highlights with HCAA stats style */}
            <div className="pt-6 border-t border-[#333333] grid grid-cols-3 gap-4 text-xs text-gray-300">
              <div>
                <span className="block text-2xl sm:text-3xl font-bold text-brand-orange tracking-tight">+35%</span>
                <span className="text-gray-400 font-medium">Turnaround Línea 7</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-bold text-white tracking-tight">24/7</span>
                <span className="text-gray-400 font-medium">Cuadrillas Técnicas</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-bold text-white tracking-tight">100%</span>
                <span className="text-gray-400 font-medium">Trazabilidad Factual</span>
              </div>
            </div>
          </div>

          {/* Right Column: PDF Image Asset */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Ambient Lighting Glow */}
            <div className="absolute -inset-2 bg-gradient-to-br from-brand-orange/25 via-brand-steel/20 to-transparent rounded-lg blur-2xl opacity-60 pointer-events-none" />

            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="relative rounded-sm overflow-hidden shadow-2xl border border-[#333333] bg-[#0A0A0A] group">
                <TraceableImage
                  src="/images/optimized/hero_robot_cell.png"
                  alt="Celda robótica automatizada de maquinado y prensado industrial con control de tiempo de ciclo - Director Consulting Group"
                  traceId="IMG-001"
                  sourcePage="PDF Pág. 1"
                  showTraceBadge={true}
                  loading="eager"
                  className="w-full h-auto object-cover aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] xl:aspect-[16/10] group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute bottom-3 left-3 right-3 bg-[#000000]/95 backdrop-blur-md p-3.5 rounded-sm border border-[#333333] text-xs text-white shadow-lg">
                  <div className="flex items-center justify-between font-semibold mb-1">
                    <span className="flex items-center gap-1.5 text-brand-orange font-bold">
                      <Award className="w-4 h-4 shrink-0" />
                      Industrialización & Robótica
                    </span>
                    <span className="text-[10px] font-mono text-gray-300 bg-white/10 px-1.5 py-0.5 rounded">Pág. 1 PDF</span>
                  </div>
                  <p className="text-gray-300 text-[11px] leading-snug">
                    Integración y optimización de celdas de manufactura con control de tiempo de ciclo y cero colisiones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
