import React from 'react';
import { Container } from '../layout/Container';
import { CAPABILITIES_LIST } from '../../content/siteData';
import { Wrench, CheckCircle } from 'lucide-react';

export const CapabilitiesSection: React.FC = () => {
  return (
    <section id="capacidades" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="h-1 w-12 bg-brand-orange mb-3" />
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange block mb-1">
            Recursos y Especialización
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
            Matriz de Fabricación, Ingeniería y Gestión de Planta
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-slate leading-relaxed">
            Conjunto multidisciplinario de capacidades operativas y de manufactura disponibles para soporte inmediato en líneas de producción (Pág. 5 del PDF).
          </p>
        </div>

        {/* Capabilities Grid with HCAA Card Geometry */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES_LIST.map((cap, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 bg-white rounded-sm border border-[#E5E5E5] shadow-sm hover:shadow-xl hover:border-brand-orange transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="w-9 h-9 rounded-sm bg-black/5 text-[#111111] flex items-center justify-center mb-4">
                  <Wrench className="w-4 h-4 text-brand-orange" />
                </div>
                <h3 className="font-bold text-[#111111] text-base mb-2">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {cap.description}
                </p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-[#E5E5E5] flex items-center gap-2 text-xs text-[#111111] font-bold">
                <CheckCircle className="w-3.5 h-3.5 text-brand-orange" />
                <span>Capacidad Verificada en PDF Pág. 5</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
