import React, { useState } from 'react';
import { Container } from '../layout/Container';
import { Modal } from '../ui/Modal';
import { TraceableImage } from '../media/TraceableImage';
import { LEADERSHIP_TEAM, ACADEMIC_ALLIANCES } from '../../content/siteData';
import { TeamMember } from '../../types';
import { GraduationCap, Phone, Mail, Check, ArrowRight } from 'lucide-react';
import { getAssetUrl } from '../../utils/assetUrl';

export const LeadershipSection: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  // Group into two executive tiers matching the Xosol structural layout
  const globalLeadership = LEADERSHIP_TEAM.slice(0, 3); // Gildardo, Jose Antonio, Francisco Heredia
  const technicalPartners = LEADERSHIP_TEAM.slice(3);   // Francisco Alvarez, Fernando Martinez, Frente Juridico

  const renderLeaderCard = (member: TeamMember) => (
    <div
      key={member.id}
      className="group relative bg-white border border-[#E5E5E5] rounded-sm shadow-sm hover:shadow-xl hover:border-brand-orange transition-all duration-300 flex flex-col h-full overflow-hidden mb-6 hover:-translate-y-1"
    >
      {/* Top Accent Line on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-brand-orange transition-colors z-20" />

      {/* Button wrapper for full-card accessibility */}
      <button
        onClick={() => setSelectedMember(member)}
        className="w-full text-left flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm"
        aria-label={`Ver biografía de ${member.name}, ${member.role}`}
      >
        {/* Headshot Image Container with aspect ratio (4:5) */}
        <div className="relative w-full aspect-[4/5] bg-black overflow-hidden">
          <TraceableImage
            src={member.image}
            alt={member.imageAlt}
            traceId={member.traceId}
            sourcePage="PDF Pág. 3 / 8"
            showTraceBadge={false}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />

          {/* Trace ID Badge in top right */}
          <div className="absolute top-3 right-3 z-10">
            <span className="text-[10px] font-mono bg-black/85 text-white px-2 py-0.5 rounded-sm shadow-sm backdrop-blur-xs font-semibold">
              {member.traceId}
            </span>
          </div>

          {/* Subtle gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Card Body matching HCAA format */}
        <div className="p-6 flex-1 flex flex-col justify-between bg-white">
          <div>
            {/* Division Overline */}
            <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-orange mb-1.5 line-clamp-1">
              {member.division}
            </span>

            {/* Name */}
            <h4 className="text-xl font-bold text-[#111111] tracking-tight group-hover:text-brand-orange transition-colors">
              {member.name}
            </h4>

            {/* Position with HCAA text-muted style */}
            <p className="text-[16px] font-medium text-brand-slate mt-2 mb-3 leading-snug">
              {member.role}
            </p>

            {/* Specialties Preview */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {member.specialties.slice(0, 2).map((spec: string, i: number) => (
                <span
                  key={i}
                  className="text-[11px] bg-[#F8FAFC] text-[#111111] px-2.5 py-0.5 rounded-sm font-medium border border-[#E5E5E5]"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Action Link at bottom (HCAA Read Bio pattern) */}
          <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-sm font-bold uppercase tracking-wider text-[#111111] group-hover:text-brand-orange transition-colors">
            <span>Leer Biografía</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
          </div>
        </div>
      </button>
    </div>
  );

  return (
    <section id="liderazgo" className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E5E5E5]">
      <Container>
        {/* Main Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="h-1 w-12 bg-brand-orange mb-3" />
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange block mb-1">
            Director Consulting Group
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
            Liderazgo y Transformación Operativa
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-slate leading-relaxed">
            "Somos un grupo de especialistas, líderes en nuestras áreas de especialización de Ingeniería y Derecho, quienes unimos nuestra experiencia, conocimiento y esfuerzo para proponer soluciones legales, innovadoras, tecnológicas y especializadas a las problemáticas que enfrentan las industrias" (Pág. 3 del PDF).
          </p>
        </div>

        {/* Tier 1: Global Leadership */}
        <div className="mb-16">
          <div className="border-b border-[#E5E5E5] pb-3 mb-8 flex items-baseline justify-between">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
              Dirección Ejecutiva y de Operaciones
            </h3>
            <span className="text-xs font-mono text-brand-slate hidden sm:inline">
              Liderazgo de Planta & Turnaround
            </span>
          </div>

          {/* Responsive Grid: 1 col on mobile, 2 on tablet, 3 on laptop/desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {globalLeadership.map(renderLeaderCard)}
          </div>
        </div>

        {/* Tier 2: Specialized Partners & Quality Directorate */}
        <div className="mb-16">
          <div className="border-b border-[#E5E5E5] pb-3 mb-8 flex items-baseline justify-between">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
              Especialistas en Calidad, Materiales y Marco Jurídico
            </h3>
            <span className="text-xs font-mono text-brand-slate hidden sm:inline">
              Aseguramiento Técnico y Blindaje Normativo
            </span>
          </div>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technicalPartners.map(renderLeaderCard)}
          </div>
        </div>

        {/* Academic Alliances Row with Refined HCAA Format */}
        <div className="bg-white p-8 rounded-sm border border-[#E5E5E5] shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-md">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange block mb-1">
                Respaldo y Vinculación Institucional
              </span>
              <h4 className="text-lg font-bold text-[#111111]">
                Alianzas con Universidades Líderes en México
              </h4>
              <p className="text-xs text-brand-slate mt-1">
                Colaboración académica y científica directa para proyectos de ingeniería avanzada (Pág. 3 del PDF).
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
              {ACADEMIC_ALLIANCES.map((univ: string, idx: number) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-sm bg-[#F8FAFC] border border-[#E5E5E5] text-xs font-bold text-[#111111] text-left"
                >
                  <GraduationCap className="w-4 h-4 text-brand-orange shrink-0" />
                  <span className="leading-snug">{univ}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Executive Modal with HCAA Dark Architecture */}
        {selectedMember && (
          <Modal
            isOpen={!!selectedMember}
            onClose={() => setSelectedMember(null)}
            title={selectedMember.name}
            subtitle={selectedMember.role}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Left Column (5 cols) */}
              <div className="md:col-span-5 space-y-4">
                <div className="w-full aspect-[4/5] rounded-sm overflow-hidden bg-black border border-[#333333] shadow-sm">
                  <img
                    src={getAssetUrl(selectedMember.image)}
                    alt={selectedMember.imageAlt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="bg-[#0A0A0A] p-4 rounded-sm border border-[#222222] text-xs space-y-2">
                  <span className="font-bold uppercase tracking-wider text-brand-orange block">
                    Contacto Directo Aprobado
                  </span>
                  {selectedMember.phone && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Phone className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                      <span className="font-medium">{selectedMember.phone}</span>
                    </div>
                  )}
                  {selectedMember.email && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Mail className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                      <span className="font-mono truncate">{selectedMember.email}</span>
                    </div>
                  )}
                  <p className="text-[10px] font-mono text-gray-500 pt-1 border-t border-[#222222]">
                    Fuente: {selectedMember.traceId} (Pág. 3 / 8)
                  </p>
                </div>
              </div>

              {/* Right Column (7 cols) */}
              <div className="md:col-span-7 space-y-5 text-sm text-gray-200">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange block">
                    {selectedMember.division}
                  </span>
                  <h4 className="text-2xl font-bold text-white mt-0.5">{selectedMember.name}</h4>
                  <p className="text-sm font-medium text-gray-400 mt-0.5">{selectedMember.role}</p>
                </div>

                <div>
                  <h5 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Trayectoria Profesional en Planta:
                  </h5>
                  <p className="text-gray-200 leading-relaxed text-sm bg-[#0A0A0A] p-4 rounded-sm border border-[#222222]">
                    {selectedMember.bio}
                  </p>
                </div>

                <div>
                  <h5 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Especialidades Técnicas:
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedMember.specialties.map((spec: string, i: number) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-white bg-[#0A0A0A] p-2.5 rounded-sm border border-[#222222] shadow-sm"
                      >
                        <Check className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                        <span className="font-medium">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedMember.education && (
                  <div className="pt-2 border-t border-slate-100">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-brand-slate mb-2">
                      Formación y Acreditaciones:
                    </h5>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {selectedMember.education.map((edu: string, i: number) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                          <span>{edu}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </Modal>
        )}
      </Container>
    </section>
  );
};
