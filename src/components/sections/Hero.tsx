import React from 'react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { TraceableImage } from '../media/TraceableImage';
import { SITE_METADATA } from '../../content/siteData';
import { ChevronRight, ArrowDownRight, Award, Gauge } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative bg-brand-navy text-white pt-12 pb-20 md:py-24 overflow-hidden border-b border-brand-steel/30">
      {/* Subtle Technical Grid Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Executive Value Proposition */}
          <div className="lg:col-span-7 space-y-6 z-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" traceId="CT-002">
                INGENIERÍA INDUSTRIAL DE ALTO DESEMPEÑO
              </Badge>
              <span className="text-xs text-gray-300 font-mono flex items-center gap-1">
                <Gauge className="w-3.5 h-3.5 text-brand-orange" />
                Métricas Garantizadas
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {SITE_METADATA.tagline}
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 font-normal leading-relaxed">
              {SITE_METADATA.description}
            </p>

            <div className="p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-xs text-sm text-gray-200 leading-relaxed">
              <strong className="text-white block font-semibold mb-1">
                Alcance Multidisciplinario de Planta:
              </strong>
              {SITE_METADATA.heroMission}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                variant="accent"
                size="lg"
                onClick={() => scrollTo('#contacto')}
                className="w-full sm:w-auto"
              >
                Agendar una Consulta Técnica
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollTo('#servicios')}
                className="w-full sm:w-auto text-white border-white/30 hover:bg-white/10 hover:text-white"
              >
                Explorar Servicios Industriales
                <ArrowDownRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* Trust highlights */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-xs text-gray-300">
              <div>
                <span className="block text-xl font-bold text-brand-orange tracking-tight">+35%</span>
                <span className="text-gray-400">Productividad en Turnaround Línea 7</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white tracking-tight">24/7</span>
                <span className="text-gray-400">Cuadrillas Técnicas México y USA</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white tracking-tight">100%</span>
                <span className="text-gray-400">Trazabilidad Factual al Documento</span>
              </div>
            </div>
          </div>

          {/* Right Column: PDF Image Asset (Hero Robot & Cell) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Outer decorative border */}
              <div className="absolute -inset-1.5 rounded-xl bg-gradient-to-tr from-brand-orange/40 to-brand-steel/60 opacity-60 blur-xs" />

              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-slate-900">
                <TraceableImage
                  src="/images/optimized/hero_robot_cell.png"
                  alt="Celda robótica automatizada de maquinado y prensado industrial"
                  traceId="IMG-001"
                  sourcePage="PDF Pág. 1"
                  showTraceBadge={true}
                  className="w-full h-auto object-cover max-h-[460px]"
                />

                {/* Overlaid Data Badge */}
                <div className="absolute bottom-3 left-3 right-3 bg-brand-navy/90 backdrop-blur-md p-3 rounded-lg border border-white/15 text-xs text-white">
                  <div className="flex items-center justify-between font-semibold mb-1">
                    <span className="flex items-center gap-1.5 text-brand-orange">
                      <Award className="w-4 h-4" />
                      Industrialización & Robótica
                    </span>
                    <span className="text-[10px] font-mono text-gray-300">Pág. 1 PDF</span>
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
