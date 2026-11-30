import React from 'react';
import { Container } from '../layout/Container';
import { TraceableImage } from '../media/TraceableImage';
import { TECHNICAL_CREDENTIALS, CLIENT_REFERENCES } from '../../content/siteData';
import { TrendingUp, ShieldCheck } from 'lucide-react';

export const CredibilityBar: React.FC = () => {
  return (
    <section className="bg-[#F2F5F8] py-20 border-b border-slate-200">
      <Container>
        {/* Banner: We track improvements and deliver */}
        <div className="max-w-3xl mb-14">
          <div className="h-1 w-12 bg-brand-orange mb-3" />
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange uppercase tracking-wider mb-2">
            <TrendingUp className="w-3.5 h-3.5" />
            Evidencia Cuantitativa de Piso
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#051934] tracking-tight uppercase">
            We Track Improvements and Deliver!
          </h2>
          <p className="mt-3 text-brand-slate text-base sm:text-lg leading-relaxed">
            Monitoreo continuo de KPIs, eliminación de cuellos de botella y recuperación de producción en semanas de intervención.
          </p>
        </div>

        {/* 2-Column Grid: Left Weekly Chart / Right Technical Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Left: Weekly productivity chart from PDF page 1 */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-sm border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-[#051934] text-lg">
                  Productividad Semanal Promedio / Piezas
                </h3>
                <p className="text-xs text-brand-slate">
                  Evolución operativa W36 a W45: estabilización tras paros por software y casting hasta 1,536 piezas.
                </p>
              </div>
              <span className="text-xs font-mono bg-slate-100 text-slate-700 px-2 py-1 rounded-sm font-semibold">
                PDF Pág. 1
              </span>
            </div>

            <div className="rounded-sm overflow-hidden border border-slate-100 bg-slate-900 p-2">
              <TraceableImage
                src="/images/optimized/productivity_chart_weekly.png"
                alt="Gráfico de productividad semanal promedio mostrando recuperación tras paros técnicos de 769 a 1,536 piezas"
                traceId="IMG-002"
                sourcePage="PDF Pág. 1"
                showTraceBadge={true}
                className="w-full h-auto"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-brand-slate">
              <span>Semana 36: 769 pzas (Base)</span>
              <span className="font-semibold text-emerald-600">Semana 45: 1,536 pzas (+100% recuperación)</span>
            </div>
          </div>

          {/* Right: Welding & Technical Certifications */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 sm:p-8 rounded-sm border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-[#051934] flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-brand-steel" />
                Acreditaciones Técnicas Internacionales
              </h3>
              <p className="text-xs text-brand-slate mb-4">
                Capacitación y procesos calificados bajo estándares mundiales de soldadura e ingeniería estructural:
              </p>

              <div className="space-y-3">
                {TECHNICAL_CREDENTIALS.map((cred) => (
                  <div key={cred.acronym} className="p-3.5 rounded-sm bg-[#F2F5F8] border border-slate-200">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#051934] text-sm">{cred.name}</span>
                      <span className="text-[10px] font-mono text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded-sm font-bold">
                        {cred.acronym}
                      </span>
                    </div>
                    <p className="text-xs text-brand-slate mt-1.5">{cred.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 bg-[#051934] text-white rounded-sm shadow-sm border-l-4 border-brand-orange">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-orange mb-1">
                Garantía Contractual de Consultoría
              </h4>
              <p className="text-xs text-gray-200 leading-relaxed">
                Ninguna intervención concluye sin la validación documental de los KPIs acordados a pie de máquina.
              </p>
            </div>
          </div>
        </div>

        {/* Client References Section */}
        <div id="industrias" className="pt-6">
          <div className="max-w-2xl mb-8">
            <div className="h-1 w-12 bg-brand-orange mb-3" />
            <h3 className="text-2xl sm:text-3xl font-bold text-[#051934] tracking-tight">
              Referencias Industriales y Clientes de Manufactura
            </h3>
            <p className="text-xs sm:text-sm text-brand-slate mt-1.5 leading-relaxed">
              Validación y soporte técnico brindado a fabricantes globales de equipo original (OEM), proveedores Tier 1 y plantas de manufactura continua (Pág. 2 del PDF).
            </p>
          </div>

          {/* Render of Client References Image from PDF Page 2 */}
          <div className="bg-white p-6 sm:p-8 rounded-sm border border-slate-200 shadow-sm mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-[#051934] uppercase tracking-wider">
                Mosaico Autorizado de Referencias de Clientes
              </span>
              <span className="text-xs font-mono bg-[#051934]/10 text-[#051934] px-2.5 py-0.5 rounded-sm">
                IMG-003 | PDF Pág. 2
              </span>
            </div>

            <div className="rounded-sm overflow-hidden border border-slate-100 bg-white">
              <TraceableImage
                src="/images/optimized/client_references_grid.png"
                alt="Matriz autorizada de logotipos y referencias de clientes industriales de Director Consulting Group"
                traceId="IMG-003"
                sourcePage="PDF Pág. 2"
                showTraceBadge={true}
                className="w-full h-auto max-h-[520px] object-contain mx-auto"
              />
            </div>
          </div>

          {/* Categorized Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {CLIENT_REFERENCES.map((c) => (
              <div
                key={c.name}
                className="p-3 rounded-sm bg-white border border-slate-200 text-center hover:border-brand-steel transition-colors shadow-sm"
              >
                <div className="font-semibold text-[#051934] text-xs truncate" title={c.name}>
                  {c.name}
                </div>
                <div className="text-[10px] text-brand-slate font-mono truncate">{c.category}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
