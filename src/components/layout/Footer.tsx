import React from 'react';
import { Container } from './Container';
import { SITE_METADATA } from '../../content/siteData';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white border-t border-brand-steel/40 pt-16 pb-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-white/10 border border-white/20 flex items-center justify-center p-1">
                <svg viewBox="0 0 40 40" className="w-full h-full fill-none">
                  <circle cx="20" cy="20" r="14" stroke="#FFFFFF" strokeWidth="2.5" />
                  <path d="M14 20h12M20 14v12" stroke="#E8721C" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-bold text-lg tracking-tight">Director Consulting Group</span>
            </div>
            <p className="text-[11px] text-gray-300 font-mono bg-white/5 p-2 rounded-sm border border-white/10">
              {SITE_METADATA.logoPlaceholder}
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              Consultoría B2B especializada en transformación operativa, mejora de desempeño, turnaround industrial, automatización y resolución de problemas técnicos para empresas manufactureras.
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Garantía de mejora en métricos respaldada contractualmente.</span>
            </div>
          </div>

          {/* Column 2: Core Engineering Services */}
          <div className="space-y-4">
            <div className="h-0.5 w-8 bg-brand-orange" />
            <h4 className="text-xs font-bold tracking-widest text-brand-orange uppercase">
              Especialidades Industriales
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <a href="#servicios" className="hover:text-brand-orange transition-colors">
                  Consultoría Administrativa & Analítica vs KPIs
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-brand-orange transition-colors">
                  Automatización, Robótica & PLC
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-brand-orange transition-colors">
                  Diseño Mecánico CAD 3D & Simulación
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-brand-orange transition-colors">
                  Mantenimiento Industrial TPM 24/7
                </a>
              </li>
              <li>
                <a href="#metodologia" className="hover:text-brand-orange transition-colors">
                  Programa Turnaround Pie de Máquina
                </a>
              </li>
              <li>
                <a href="#casos-de-exito" className="hover:text-brand-orange transition-colors">
                  Monitoreo OEE y SCADA en Tiempo Real
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Regional Hubs & Operational Hotlines */}
          <div className="space-y-4">
            <div className="h-0.5 w-8 bg-brand-orange" />
            <h4 className="text-xs font-bold tracking-widest text-brand-orange uppercase">
              Presencia y Cobertura
            </h4>
            <div className="space-y-3.5 text-sm text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Monterrey, N.L., México</strong>
                  <span className="text-xs text-gray-400 font-mono">Tel: +52 81 1692 9019</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Puebla, México</strong>
                  <span className="text-xs text-gray-400 font-mono">Tel: +52 222 789 6404</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Tijuana, B.C., México</strong>
                  <span className="text-xs text-gray-400 font-mono">{SITE_METADATA.contacts.corporatePhonePlaceholder}</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1 text-xs text-brand-smoke font-medium">
                <Clock className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                <span>{SITE_METADATA.supportHotline}</span>
              </div>
            </div>
          </div>

          {/* Column 4: Documented Contacts & Governance */}
          <div className="space-y-4">
            <div className="h-0.5 w-8 bg-brand-orange" />
            <h4 className="text-xs font-bold tracking-widest text-brand-orange uppercase">
              Enlaces y Trazabilidad
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                <a href={`mailto:${SITE_METADATA.contacts.commercialEmail}`} className="hover:text-white transition-colors truncate">
                  {SITE_METADATA.contacts.commercialEmail}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                <a href={`mailto:${SITE_METADATA.contacts.officerEmail}`} className="hover:text-white transition-colors truncate">
                  {SITE_METADATA.contacts.officerEmail}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                <span className="font-mono">81-1692-9019</span>
              </li>
            </ul>

            <div className="pt-2">
              <span className="text-xs text-gray-400 block mb-1">Redes Sociales Institucionales:</span>
              <p className="text-xs text-gray-300 font-mono bg-white/5 px-2 py-1.5 rounded-sm border border-white/10">
                [Insertar enlaces oficiales autorizados desde el PDF]
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            &copy; {new Date().getFullYear()} Director Consulting Group. Todos los derechos reservados.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span className="text-gray-300">
              Aviso de Privacidad: <span className="font-mono text-gray-400">[Agregar texto legal desde el documento]</span>
            </span>
            <span className="inline-flex items-center gap-1 text-gray-400">
              <ExternalLink className="w-3 h-3" />
              Trazabilidad Documental: CT-001 a CT-035 / IMG-001 a IMG-015
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
};
