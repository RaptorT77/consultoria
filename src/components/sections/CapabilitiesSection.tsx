import React from 'react';
import { Container } from '../layout/Container';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { CAPABILITIES_LIST } from '../../content/siteData';
import { Wrench, CheckCircle } from 'lucide-react';

export const CapabilitiesSection: React.FC = () => {
  return (
    <section id="capacidades" className="py-20 bg-white border-b border-slate-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="accent" traceId="CT-021" className="mb-3">
            CAPACIDADES Y RECURSOS TÉCNICOS
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Matriz de Fabricación, Ingeniería y Gestión de Planta
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-slate leading-relaxed">
            Conjunto multidisciplinario de capacidades operativas y de manufactura disponibles para soporte inmediato en líneas de producción (Pág. 5 del PDF).
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES_LIST.map((cap, idx) => (
            <Card key={idx} className="p-6 border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded bg-brand-navy/5 text-brand-navy flex items-center justify-center mb-3">
                  <Wrench className="w-4 h-4 text-brand-orange" />
                </div>
                <h3 className="font-bold text-brand-navy text-base mb-2">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {cap.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-brand-steel font-semibold">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Capacidad Verificada en PDF Pág. 5</span>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
