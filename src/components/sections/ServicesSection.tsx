import React from 'react';
import { Container } from '../layout/Container';
import { TraceableImage } from '../media/TraceableImage';
import { CORE_SERVICES } from '../../content/siteData';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const scrollToContact = () => {
    const el = document.querySelector('#contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicios" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="h-1 w-12 bg-brand-orange mb-3" />
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange block mb-1">
            Portafolio Especializado
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
            Servicios Principales de Consultoría e Ingeniería
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-slate leading-relaxed">
            Intervenciones técnicas directas en piso de planta con impacto medible en velocidad de ejecución, garantías contractuales y retorno de inversión acelerado (Pág. 4 del PDF).
          </p>
        </div>

        {/* 2x2 Services Grid with HCAA Card Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CORE_SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="group bg-white border border-[#E5E5E5] rounded-sm shadow-sm hover:shadow-xl hover:border-brand-orange transition-all duration-300 flex flex-col h-full overflow-hidden hover:-translate-y-1"
            >
              {/* Top Accent Line */}
              <div className="h-1 bg-transparent group-hover:bg-brand-orange transition-colors" />

              {/* Service Image from PDF Page 4 */}
              <div className="relative h-60 sm:h-64 overflow-hidden bg-black">
                <TraceableImage
                  src={service.image}
                  alt={service.imageAlt}
                  traceId={`IMG-01${index}`}
                  sourcePage="PDF Pág. 4"
                  showTraceBadge={false}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="text-xs font-bold uppercase tracking-wider bg-black/90 text-white px-3 py-1 rounded-sm shadow-sm backdrop-blur-xs">
                    Servicio {index + 1}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="text-[10px] font-mono bg-black/85 text-white px-2 py-0.5 rounded shadow-sm">
                    {service.traceId}
                  </span>
                </div>
              </div>

              {/* Service Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight group-hover:text-brand-orange transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-orange mt-1 mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-brand-slate leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <h4 className="text-xs font-bold text-[#111111] uppercase tracking-wider mb-3">
                    Capacidades y Entregables Incluidos:
                  </h4>
                  <ul className="space-y-2.5 mb-6">
                    {service.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#111111]">
                        <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">
                    Ref: {service.traceId} | Pág. 4
                  </span>
                  <button
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111] group-hover:text-brand-orange transition-colors"
                  >
                    <span>Solicitar Diagnóstico</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
