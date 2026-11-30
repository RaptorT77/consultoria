import React from 'react';
import { Container } from '../layout/Container';
import { TURNAROUND_SCOPE } from '../../content/siteData';
import { Check, X, ShieldAlert, Clock, Users, Target, Activity } from 'lucide-react';

export const MethodologySection: React.FC = () => {
  return (
    <section id="metodologia" className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E5E5E5]">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="h-1 w-12 bg-brand-orange mb-3" />
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange block mb-1">
            Garantía y Esquema Contractual
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
            Metodología de Trabajo y Turnaround
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-slate leading-relaxed">
            Modelo de intervención estructurado por bloques de tiempo, con asignación de personal multidisciplinario y compromisos de productividad medibles y auditables (Pág. 7 del PDF).
          </p>
        </div>

        {/* 3 Pillars of Service */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Pillar 1: Time & Team */}
          <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#E5E5E5] shadow-sm flex flex-col justify-between hover:border-brand-orange transition-all duration-300">
            <div>
              <div className="w-10 h-10 rounded-sm bg-black/5 flex items-center justify-center text-brand-orange mb-4">
                <Clock className="w-5 h-5 text-brand-orange" />
              </div>
              <h3 className="font-bold text-[#111111] text-lg mb-1">
                {TURNAROUND_SCOPE.duration}
              </h3>
              <p className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">
                Compromiso de permanencia en planta
              </p>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                Periodo mínimo requerido para estabilizar la línea, realizar diagnósticos de causa raíz y consolidar la nueva cadencia productiva.
              </p>
            </div>
          </div>

          {/* Pillar 2: Specialized Crew */}
          <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#E5E5E5] shadow-sm flex flex-col justify-between hover:border-brand-orange transition-all duration-300">
            <div>
              <div className="w-10 h-10 rounded-sm bg-black/5 flex items-center justify-center text-[#111111] mb-4">
                <Users className="w-5 h-5 text-[#111111]" />
              </div>
              <h3 className="font-bold text-[#111111] text-lg mb-1">
                {TURNAROUND_SCOPE.teamAllocation}
              </h3>
              <p className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">
                Dotación técnica integral en piso
              </p>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                Especialistas electromecánicos, programadores y expertos en herramentales respaldados por la supervisión de un Consultor Senior.
              </p>
            </div>
          </div>

          {/* Pillar 3: Warranty */}
          <div className="bg-white p-6 sm:p-8 rounded-sm border-t-2 border-brand-orange border-[#E5E5E5] shadow-sm flex flex-col justify-between hover:border-brand-orange transition-all duration-300">
            <div>
              <div className="w-10 h-10 rounded-sm bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-4">
                <Target className="w-5 h-5 text-brand-orange" />
              </div>
              <h3 className="font-bold text-[#111111] text-lg mb-1">
                {TURNAROUND_SCOPE.guarantee}
              </h3>
              <p className="text-xs font-bold text-brand-orange mb-3 uppercase tracking-wider">
                Compromiso contractual por escrito
              </p>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                El diagnóstico se traduce directamente en una propuesta de solución con un porcentaje de incremento pactado sobre la línea base.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Scope: Included vs Not Included */}
        <div className="bg-white rounded-sm border border-[#E5E5E5] shadow-sm overflow-hidden">
          <div className="p-6 sm:p-8 bg-[#000000] text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#222222]">
            <div>
              <span className="text-xs font-mono text-brand-orange tracking-widest uppercase block mb-1">
                Alcance Operativo de la Propuesta
              </span>
              <h3 className="text-xl sm:text-2xl font-bold">
                Desde Pie de Máquina hasta Salida de Pieza Fabricada / Maquinada
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono bg-white/10 px-3 py-1.5 rounded-sm border border-white/20 self-start md:self-auto">
              <Activity className="w-4 h-4 text-emerald-400" />
              Soporte Continuo 24 Horas
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E5E5]">
            {/* Included */}
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-4 text-emerald-700 font-bold text-base">
                <Check className="w-5 h-5 text-emerald-600" />
                <span>Servicios y Recursos Incluidos en la Propuesta:</span>
              </div>
              <ul className="space-y-3">
                {TURNAROUND_SCOPE.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Not Included / Optional Additions */}
            <div className="p-6 sm:p-8 bg-slate-50/60">
              <div className="flex items-center gap-2 mb-4 text-[#051934] font-bold text-base">
                <ShieldAlert className="w-5 h-5 text-amber-600" />
                <span>Límites de Alcance (No incluidos, cotizables por separado):</span>
              </div>
              <p className="text-xs text-brand-slate mb-4 italic">
                Para mantener la máxima transparencia técnica, el documento fuente delimita explícitamente los rubros no contemplados en el bloque base:
              </p>
              <ul className="space-y-3">
                {TURNAROUND_SCOPE.notIncluded.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                    <X className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
