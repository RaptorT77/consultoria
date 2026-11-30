import React from 'react';
import { Container } from '../layout/Container';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TraceableImage } from '../media/TraceableImage';
import { CORE_SERVICES } from '../../content/siteData';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const scrollToContact = () => {
    const el = document.querySelector('#contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicios" className="py-20 bg-white border-b border-slate-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="accent" className="mb-3">
            Áreas Troncales de Ingeniería
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Servicios Principales de Consultoría e Industrialización
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-slate leading-relaxed">
            Intervenciones integrales orientadas a resultados tangibles en piso de producción: velocidad de ejecución, garantías contractuales, mitigación de riesgos y retorno de inversión acelerado.
          </p>
        </div>

        {/* 2x2 Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CORE_SERVICES.map((service, index) => (
            <Card key={service.id} className="flex flex-col h-full border-slate-200">
              {/* Service Image from PDF Page 4 */}
              <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-900">
                <TraceableImage
                  src={service.image}
                  alt={service.imageAlt}
                  traceId={`IMG-01${index}`}
                  sourcePage="PDF Pág. 4"
                  showTraceBadge={true}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="primary" traceId={service.traceId} className="bg-brand-navy/90 text-white border-white/20">
                    Servicio {index + 1}
                  </Badge>
                </div>
              </div>

              {/* Service Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-navy tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm font-semibold text-brand-steel mt-1 mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-brand-slate leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider mb-3">
                    Capacidades y Entregables Incluidos:
                  </h4>
                  <ul className="space-y-2 mb-6">
                    {service.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-slate">
                        <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-slate">
                    Ref: {service.traceId} | Pág. 4
                  </span>
                  <button
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-orange transition-colors"
                  >
                    Solicitar Diagnóstico
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
