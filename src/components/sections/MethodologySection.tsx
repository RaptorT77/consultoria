import React from 'react';
import { Container } from '../layout/Container';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { TURNAROUND_SCOPE } from '../../content/siteData';
import { Check, X, ShieldAlert, Clock, Users, Target, Activity } from 'lucide-react';

export const MethodologySection: React.FC = () => {
  return (
    <section id="metodologia" className="py-20 bg-brand-smoke border-b border-slate-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="accent" traceId={TURNAROUND_SCOPE.traceId} className="mb-3">
            METODOLOGÍA Y PROPUESTA DE SERVICIO
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Esquema Contractual y Garantía de Turnaround
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-slate leading-relaxed">
            Modelo de intervención estructurado por bloques de tiempo, con asignación de personal multidisciplinario y compromisos de productividad medibles y auditables (Pág. 7 del PDF).
          </p>
        </div>

        {/* 3 Pillars of Service */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Pillar 1: Time & Team */}
          <Card className="p-6 border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-brand-navy/10 flex items-center justify-center text-brand-navy mb-4">
              <Clock className="w-5 h-5 text-brand-orange" />
            </div>
            <h3 className="font-bold text-brand-navy text-lg mb-1">
              {TURNAROUND_SCOPE.duration}
            </h3>
            <p className="text-xs font-semibold text-brand-steel mb-3">
              Compromiso de permanencia en planta
            </p>
            <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
              Periodo mínimo requerido para estabilizar la línea, realizar diagnósticos de causa raíz y consolidar la nueva cadencia productiva.
            </p>
          </Card>

          {/* Pillar 2: Specialized Crew */}
          <Card className="p-6 border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-brand-navy/10 flex items-center justify-center text-brand-navy mb-4">
              <Users className="w-5 h-5 text-brand-steel" />
            </div>
            <h3 className="font-bold text-brand-navy text-lg mb-1">
              {TURNAROUND_SCOPE.teamAllocation}
            </h3>
            <p className="text-xs font-semibold text-brand-steel mb-3">
              Dotación técnica integral en piso
            </p>
            <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
              Especialistas electromecánicos, programadores y expertos en herramentales respaldados por la supervisión de un Consultor Senior.
            </p>
          </Card>

          {/* Pillar 3: Warranty */}
          <Card className="p-6 border-brand-orange/40 bg-brand-orange/5">
            <div className="w-10 h-10 rounded-lg bg-brand-orange/20 flex items-center justify-center text-brand-orange mb-4">
              <Target className="w-5 h-5 text-brand-orange" />
            </div>
            <h3 className="font-bold text-brand-navy text-lg mb-1">
              {TURNAROUND_SCOPE.guarantee}
            </h3>
            <p className="text-xs font-semibold text-brand-orange mb-3">
              Compromiso contractual por escrito
            </p>
            <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
              El diagnóstico se traduce directamente en una propuesta de solución con un porcentaje de incremento pactado sobre la línea base.
            </p>
          </Card>
        </div>

        {/* Detailed Scope: Included vs Not Included */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 sm:p-8 bg-brand-navy text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-brand-orange tracking-widest uppercase">
                Alcance Operativo de la Propuesta
              </span>
              <h3 className="text-xl sm:text-2xl font-bold mt-1">
                Desde Pie de Máquina hasta Salida de Pieza Fabricada / Maquinada
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono bg-white/10 px-3 py-1.5 rounded border border-white/20">
              <Activity className="w-4 h-4 text-emerald-400" />
              Soporte Continuo 24 Horas
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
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
              <div className="flex items-center gap-2 mb-4 text-brand-slate font-bold text-base">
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
