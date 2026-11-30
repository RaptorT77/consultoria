import React, { useState } from 'react';
import { Container } from '../layout/Container';
import { TraceableImage } from '../media/TraceableImage';
import { TECHNICAL_CREDENTIALS, CLIENT_REFERENCES } from '../../content/siteData';
import { getAssetUrl } from '../../utils/assetUrl';
import { TrendingUp, ShieldCheck, ChevronDown, ChevronUp, Layers, CheckCircle2 } from 'lucide-react';

const CATEGORIES = [
  'Todos',
  'Automotriz OEM',
  'Tier 1 / Proveedores',
  'Industrial y Alimentos',
  'Sector Público e Infraestructura'
] as const;

export const CredibilityBar: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [showOriginalMosaic, setShowOriginalMosaic] = useState<boolean>(false);

  const filteredClients = selectedCategory === 'Todos'
    ? CLIENT_REFERENCES
    : CLIENT_REFERENCES.filter((c) => c.category === selectedCategory);

  return (
    <section className="bg-white py-20 border-b border-[#E5E5E5]">
      <Container>
        {/* Banner: We track improvements and deliver */}
        <div className="max-w-3xl mb-14">
          <div className="h-1 w-12 bg-brand-orange mb-3" />
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange uppercase tracking-wider mb-2">
            <TrendingUp className="w-3.5 h-3.5" />
            Evidencia Cuantitativa de Piso
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight uppercase">
            We Track Improvements and Deliver!
          </h2>
          <p className="mt-3 text-brand-slate text-base sm:text-lg leading-relaxed">
            Monitoreo continuo de KPIs, eliminación de cuellos de botella y recuperación de producción en semanas de intervención.
          </p>
        </div>

        {/* 2-Column Grid: Left Weekly Chart / Right Technical Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Left: Weekly productivity chart from PDF page 1 */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-sm border border-[#E5E5E5] shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E5E5E5]">
              <div>
                <h3 className="font-bold text-[#111111] text-lg">
                  Productividad Semanal Promedio / Piezas
                </h3>
                <p className="text-xs text-brand-slate">
                  Evolución operativa W36 a W45: estabilización tras paros por software y casting hasta 1,536 piezas.
                </p>
              </div>
              <span className="text-xs font-mono bg-gray-100 text-gray-800 px-2 py-1 rounded-sm font-semibold">
                PDF Pág. 1
              </span>
            </div>

            <div className="rounded-sm overflow-hidden border border-[#E5E5E5] bg-[#0A0A0A] p-2">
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
              <span className="font-bold text-emerald-600">Semana 45: 1,536 pzas (+100% recuperación)</span>
            </div>
          </div>

          {/* Right: Welding & Technical Certifications */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#E5E5E5] shadow-sm">
              <h3 className="text-lg font-bold text-[#111111] flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-brand-orange" />
                Acreditaciones Técnicas Internacionales
              </h3>
              <p className="text-xs text-brand-slate mb-4">
                Capacitación y procesos calificados bajo estándares mundiales de soldadura e ingeniería estructural:
              </p>

              <div className="space-y-3">
                {TECHNICAL_CREDENTIALS.map((cred) => (
                  <div key={cred.acronym} className="p-3.5 rounded-sm bg-[#F8FAFC] border border-[#E5E5E5]">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#111111] text-sm">{cred.name}</span>
                      <span className="text-[10px] font-mono text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded-sm font-bold">
                        {cred.acronym}
                      </span>
                    </div>
                    <p className="text-xs text-brand-slate mt-1.5">{cred.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 bg-[#000000] text-white rounded-sm shadow-sm border-l-4 border-brand-orange">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-orange mb-1">
                Garantía Contractual de Consultoría
              </h4>
              <p className="text-xs text-gray-200 leading-relaxed">
                Ninguna intervención concluye sin la validación documental de los KPIs acordados a pie de máquina.
              </p>
            </div>
          </div>
        </div>

        {/* Client References Section: Disaggregated Harmonious Grid */}
        <div id="industrias" className="pt-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="h-1 w-12 bg-brand-orange mb-3" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                Portafolio Industrial & Validación de Planta
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight mt-1">
                Referencias Industriales y Clientes de Manufactura
              </h3>
              <p className="text-xs sm:text-sm text-brand-slate mt-2 leading-relaxed">
                Soporte técnico integral, estabilización operativa y consultoría aplicada a fabricantes globales de equipo original (OEM), proveedores Tier 1 y plantas de manufactura continua (Pág. 2 del PDF).
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto text-xs font-mono bg-black/5 text-[#111111] px-3 py-1.5 rounded-sm font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange" />
              <span>{CLIENT_REFERENCES.length} Marcas Industriales Validadas</span>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              const count = cat === 'Todos'
                ? CLIENT_REFERENCES.length
                : CLIENT_REFERENCES.filter((c) => c.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-bold px-3.5 py-2 rounded-sm border transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#FE3800] border-[#FE3800] text-white shadow-sm'
                      : 'bg-white border-[#E5E5E5] text-[#111111] hover:border-brand-orange hover:text-brand-orange'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Harmonious Logo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 mb-8">
            {filteredClients.map((client) => (
              <div
                key={client.name}
                className="bg-white border border-[#E5E5E5] rounded-sm p-4 flex flex-col items-center justify-between text-center transition-all duration-300 hover:border-brand-orange hover:shadow-md hover:-translate-y-0.5 group min-h-[145px]"
              >
                {/* Logo Image with Original Colors and Proportions */}
                <div className="h-16 w-full flex items-center justify-center p-1 bg-white">
                  {client.logoImage ? (
                    <img
                      src={getAssetUrl(client.logoImage)}
                      alt={`Logotipo de ${client.name}`}
                      className="max-h-12 max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="text-xs font-bold text-[#111111] uppercase tracking-wide">
                      {client.name}
                    </div>
                  )}
                </div>

                {/* Text Metadata */}
                <div className="w-full mt-2 pt-2 border-t border-[#F1F5F9]">
                  <div className="font-bold text-[#111111] text-xs truncate" title={client.name}>
                    {client.name}
                  </div>
                  <div
                    className="text-[10px] text-brand-slate truncate mt-0.5"
                    title={client.note || client.category}
                  >
                    {client.note || client.category}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Traceability: Collapsible Original Document Mosaic from PDF Page 2 */}
          <div className="pt-4 border-t border-[#E5E5E5]">
            <button
              onClick={() => setShowOriginalMosaic(!showOriginalMosaic)}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] hover:text-brand-orange transition-colors py-2 px-3 rounded-sm border border-[#E5E5E5] bg-[#F8FAFC]"
            >
              <Layers className="w-4 h-4 text-brand-orange" />
              <span>
                {showOriginalMosaic
                  ? 'Ocultar Mosaico Documental Original'
                  : 'Ver Mosaico Documental Original de Referencias (IMG-003 | PDF Pág. 2)'}
              </span>
              {showOriginalMosaic ? (
                <ChevronUp className="w-4 h-4 text-brand-orange" />
              ) : (
                <ChevronDown className="w-4 h-4 text-brand-orange" />
              )}
            </button>

            {showOriginalMosaic && (
              <div className="mt-4 p-4 sm:p-6 bg-white border border-[#E5E5E5] rounded-sm shadow-sm transition-all duration-300">
                <div className="flex items-center justify-between mb-3 text-xs text-brand-slate">
                  <span className="font-bold text-[#111111] uppercase tracking-wider">
                    Mosaico de Origen Escaneado (PDF Pág. 2)
                  </span>
                  <span className="font-mono bg-black/5 text-[#111111] px-2.5 py-0.5 rounded-sm font-semibold">
                    IMG-003 | Trazabilidad Documental
                  </span>
                </div>
                <div className="rounded-sm overflow-hidden border border-[#E5E5E5] bg-white p-2">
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
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
