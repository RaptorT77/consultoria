import React, { useState } from 'react';
import { Container } from '../layout/Container';
import { TraceableImage } from '../media/TraceableImage';
import { CASE_STUDY_VW } from '../../content/siteData';
import { AlertTriangle, CheckCircle, Users, Cpu, Layers } from 'lucide-react';

export const CaseStudySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'comparativo' | 'dashboard' | 'cuadrilla'>('comparativo');

  return (
    <section id="casos-de-exito" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="h-1 w-12 bg-brand-orange mb-3" />
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange block mb-1">
            Resultados Comprobados de Planta
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight">
            Turnaround Operativo: Línea 7 Volkswagen
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-slate leading-relaxed">
            Intervención de estabilización técnica ejecutada entre el 3 de septiembre y el 10 de octubre de 2026, logrando una elevación del 35% en el volumen de producción diaria (Págs. 6 y 7 del PDF).
          </p>
        </div>

        {/* Highlight KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-brand-navy text-white p-6 rounded-sm shadow-md border-t-2 border-brand-orange">
            <span className="text-[11px] text-brand-orange uppercase font-bold tracking-wider block mb-1">
              Incremento Productividad
            </span>
            <div className="text-4xl font-extrabold text-brand-orange tracking-tight">
              {CASE_STUDY_VW.productivityIncrease}
            </div>
            <p className="text-xs text-gray-300 mt-2">
              Validado contractualmente tras diagnóstico de causa raíz y erradicación de paros.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-6 rounded-sm border border-slate-200">
            <span className="text-[11px] text-brand-slate uppercase font-bold tracking-wider block mb-1">
              Volumen Estabilizado
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
              {CASE_STUDY_VW.unitsDaily}
            </div>
            <p className="text-xs text-brand-slate mt-2">
              Promedio de 1,550 a 1,600 uds con picos de 1,800 unidades diarias.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-6 rounded-sm border border-slate-200">
            <span className="text-[11px] text-brand-slate uppercase font-bold tracking-wider block mb-1">
              Cobertura de Planta
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
              24h x 7 Días
            </div>
            <p className="text-xs text-brand-slate mt-2">
              6 operativos especializados por turno en 3 turnos rotativos continuos.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-6 rounded-sm border border-slate-200">
            <span className="text-[11px] text-brand-slate uppercase font-bold tracking-wider block mb-1">
              Periodo Ejecutado
            </span>
            <div className="text-lg font-bold text-brand-navy tracking-tight">
              3 Sept - 10 Oct 2026
            </div>
            <p className="text-xs text-brand-slate mt-2">
              Diagnóstico, reparación de servomotores, herramentales y preventivos.
            </p>
          </div>
        </div>

        {/* Tab Navigation with mobile horizontal scroll */}
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto no-scrollbar space-x-2 sm:space-x-6">
          <button
            onClick={() => setActiveTab('comparativo')}
            className={`pb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'comparativo'
                ? 'border-brand-orange text-brand-navy'
                : 'border-transparent text-brand-slate hover:text-brand-navy'
            }`}
          >
            <Layers className="w-4 h-4" />
            Diagrama de Flujo (Antes vs Hoy)
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`pb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'dashboard'
                ? 'border-brand-orange text-brand-navy'
                : 'border-transparent text-brand-slate hover:text-brand-navy'
            }`}
          >
            <Cpu className="w-4 h-4" />
            Monitoreo OEE en Vivo (BRP / Kolben)
          </button>
          <button
            onClick={() => setActiveTab('cuadrilla')}
            className={`pb-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'cuadrilla'
                ? 'border-brand-orange text-brand-navy'
                : 'border-transparent text-brand-slate hover:text-brand-navy'
            }`}
          >
            <Users className="w-4 h-4" />
            Estructura de Cuadrilla 24/7
          </button>
        </div>

        {/* Tab 1: Diagram Antes vs Hoy */}
        {activeTab === 'comparativo' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-[#F8FAFC] p-4 sm:p-6 rounded-sm border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">
                  Diagrama de Estaciones: Línea 7 Volkswagen (3 Sept vs 10 Oct 2026)
                </span>
                <span className="text-xs font-mono bg-brand-navy/10 text-brand-navy px-2 py-0.5 rounded-sm self-start sm:self-auto">
                  IMG-014 | PDF Pág. 6
                </span>
              </div>
              <div className="rounded-sm overflow-hidden border border-slate-200 bg-white">
                <TraceableImage
                  src={CASE_STUDY_VW.diagramImage}
                  alt="Diagrama de flujo de estaciones de Línea 7 Volkswagen comparando condiciones antes y hoy con aumento de productividad del 35%"
                  traceId="IMG-014"
                  sourcePage="PDF Pág. 6"
                  showTraceBadge={true}
                  className="w-full h-auto"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Antes */}
              <div className="p-6 rounded-sm border border-red-200 bg-red-50/40">
                <div className="flex items-center gap-2 text-red-700 font-bold text-base sm:text-lg mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                  <h4>Condición Inicial (3 Septiembre 2026): Estado Crítico</h4>
                </div>
                <ul className="space-y-2.5">
                  {CASE_STUDY_VW.beforeConditions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-red-950">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hoy */}
              <div className="p-6 rounded-sm border border-emerald-200 bg-emerald-50/40">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-base sm:text-lg mb-4">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <h4>Resultado Alcanzado (10 Octubre 2026): Estabilización</h4>
                </div>
                <ul className="space-y-2.5">
                  {CASE_STUDY_VW.todayResults.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-emerald-950">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Dashboard OEE BRP */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-slate-900 text-white p-4 sm:p-6 rounded-sm border border-slate-800 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
                <div>
                  <h3 className="font-bold text-lg text-white">
                    Dashboard de Seguimiento Línea C BRP / Kolbenschmidt Pistons
                  </h3>
                  <p className="text-xs text-gray-400">
                    Sistema SCADA en vivo: OEE Global (49.9%), Cadencia de Línea (80 uds/h), Scrap (10.7%) y Paros Acumulados.
                  </p>
                </div>
                <span className="text-xs font-mono bg-brand-orange/20 text-brand-orange px-2.5 py-1 rounded font-bold border border-brand-orange/30 self-start sm:self-auto">
                  IMG-015 | PDF Pág. 6 y 7
                </span>
              </div>

              <div className="rounded-sm overflow-hidden border border-slate-700 bg-slate-950">
                <TraceableImage
                  src={CASE_STUDY_VW.dashboardImage}
                  alt="Captura real del Dashboard SCADA de monitoreo de Línea C BRP Kolbenschmidt con métricos de OEE, cadencia y estado en orden"
                  traceId="IMG-015"
                  sourcePage="PDF Pág. 6 y 7"
                  showTraceBadge={true}
                  className="w-full h-auto"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-gray-300">
                <div className="bg-slate-800/60 p-3 rounded-sm border border-slate-700">
                  <span className="text-gray-400 block text-[11px]">Producto Ensamble</span>
                  <strong className="text-white">WOLF V1 (Pistón BRP)</strong>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-sm border border-slate-700">
                  <span className="text-gray-400 block text-[11px]">Tiempo Ciclo Actual</span>
                  <strong className="text-white">44.8 s (Meta: 45.0 s)</strong>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-sm border border-slate-700">
                  <span className="text-gray-400 block text-[11px]">Meta Diaria</span>
                  <strong className="text-white">1,350 Unidades</strong>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-sm border border-slate-700">
                  <span className="text-gray-400 block text-[11px]">Calidad (FPY)</span>
                  <strong className="text-emerald-400">89.3% Rendimiento</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Shift Allocation */}
        {activeTab === 'cuadrilla' && (
          <div className="bg-[#F8FAFC] p-6 sm:p-8 rounded-sm border border-slate-200 animate-fade-in space-y-6">
            <div>
              <h3 className="text-xl font-bold text-brand-navy">
                Estructura de Personal Especialista Electromecánico
              </h3>
              <p className="text-sm text-brand-slate mt-1">
                Despliegue operativo continuo 24 horas x 7 días, cubriendo descansos para asegurar cero paros en cambios de turno (Pág. 6 del PDF).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-sm border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-brand-navy">Turno 1</span>
                  <span className="text-xs font-mono bg-brand-navy/10 px-2 py-0.5 rounded-sm text-brand-navy font-semibold">
                    6 Operativos
                  </span>
                </div>
                <p className="text-xs text-brand-slate">
                  Atención directa de estaciones 10.1 a 80.2, robots manipuladores y lavadora.
                </p>
              </div>

              <div className="bg-white p-5 rounded-sm border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-brand-navy">Turno 2</span>
                  <span className="text-xs font-mono bg-brand-navy/10 px-2 py-0.5 rounded-sm text-brand-navy font-semibold">
                    6 Operativos
                  </span>
                </div>
                <p className="text-xs text-brand-slate">
                  Mantenimiento autónomo, ajuste de grippers y prevención de colisiones.
                </p>
              </div>

              <div className="bg-white p-5 rounded-sm border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-brand-navy">Turno 3</span>
                  <span className="text-xs font-mono bg-brand-navy/10 px-2 py-0.5 rounded-sm text-brand-navy font-semibold">
                    6 Operativos
                  </span>
                </div>
                <p className="text-xs text-brand-slate">
                  Monitoreo de fluidos, extracción y reemplazo de componentes desgastados.
                </p>
              </div>
            </div>

            <div className="p-4 bg-white rounded-sm border border-slate-200 flex items-center gap-3">
              <Users className="w-5 h-5 text-brand-orange shrink-0" />
              <div className="text-xs sm:text-sm text-brand-navy">
                <strong>Esquema Cubre Descanso:</strong> Relevo estructurado para mantener el flujo constante en fines de semana y días festivos.
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};
