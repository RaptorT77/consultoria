import React, { useState } from 'react';
import { Container } from '../layout/Container';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { TraceableImage } from '../media/TraceableImage';
import { LEADERSHIP_TEAM, ACADEMIC_ALLIANCES } from '../../content/siteData';
import { TeamMember } from '../../types';
import { GraduationCap, Phone, Mail, Check } from 'lucide-react';

export const LeadershipSection: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section id="liderazgo" className="py-20 bg-brand-smoke border-b border-slate-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="accent" className="mb-3">
            EQUIPO DIRECTIVO Y TÉCNICO
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Quiénes Somos: Liderazgo Multidisciplinario
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-slate leading-relaxed">
            "Somos un grupo de especialistas, líderes en nuestras áreas de especialización de Ingeniería y Derecho, quienes unimos nuestra experiencia, conocimiento y esfuerzo para proponer soluciones legales, innovadoras, tecnológicas y especializadas a las problemáticas que enfrentan las industrias, y asimismo hacemos realidad las ideas de nuestros clientes" (Pág. 3 del PDF).
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {LEADERSHIP_TEAM.map((member) => (
            <Card key={member.id} className="flex flex-col h-full bg-white border-slate-200">
              {/* Photo from PDF */}
              <div className="relative h-64 bg-slate-900 overflow-hidden">
                <TraceableImage
                  src={member.image}
                  alt={member.imageAlt}
                  traceId={member.traceId}
                  sourcePage="PDF Pág. 3 / 8"
                  showTraceBadge={true}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3">
                  <span className="text-[10px] font-mono bg-brand-navy/80 text-white px-2 py-0.5 rounded backdrop-blur-xs font-semibold">
                    {member.traceId}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-brand-navy tracking-tight">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-brand-orange mt-0.5 mb-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-brand-slate font-medium mb-3">
                    {member.division}
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {member.specialties.slice(0, 2).map((spec, i) => (
                      <span key={i} className="text-[11px] bg-brand-smoke text-brand-navy px-2 py-0.5 rounded border border-slate-200 font-medium">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedMember(member)}
                    className="text-xs font-bold text-brand-steel hover:text-brand-orange transition-colors flex items-center gap-1 focus:outline-none focus:underline"
                  >
                    Ver Biografía y Especialidad &rarr;
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Academic Alliances Row */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm text-center">
          <span className="text-xs font-bold text-brand-navy uppercase tracking-wider block mb-2">
            Respaldo Académico y Vinculación Universitaria
          </span>
          <p className="text-xs text-brand-slate max-w-2xl mx-auto mb-6">
            Especialistas formados y vinculados activamente con las instituciones líderes en ingeniería y ciencia de México (Pág. 3 del PDF):
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {ACADEMIC_ALLIANCES.map((univ, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-smoke text-brand-navy font-semibold text-xs border border-slate-200"
              >
                <GraduationCap className="w-4 h-4 text-brand-orange" />
                <span>{univ}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Member Detail Modal */}
        {selectedMember && (
          <Modal
            isOpen={!!selectedMember}
            onClose={() => setSelectedMember(null)}
            title={selectedMember.name}
            subtitle={selectedMember.role}
          >
            <div className="space-y-4 text-sm text-brand-navy">
              <div className="flex flex-col sm:flex-row gap-4 items-start pb-4 border-b border-slate-100">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-900 shrink-0 border border-slate-200">
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-brand-steel">{selectedMember.division}</h4>
                  <p className="text-xs text-brand-slate font-mono mt-0.5">
                    Fuente de verificación: {selectedMember.traceId} (PDF Pág. 3 / Pág. 8)
                  </p>
                  <div className="mt-3 space-y-1 text-xs text-slate-700">
                    {selectedMember.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-brand-orange" />
                        <span>{selectedMember.phone}</span>
                      </div>
                    )}
                    {selectedMember.email && (
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-brand-orange" />
                        <span>{selectedMember.email}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-bold text-xs uppercase tracking-wider text-brand-slate mb-1">
                  Biografía Profesional Aprobada:
                </h5>
                <p className="text-slate-700 leading-relaxed text-sm">
                  {selectedMember.bio}
                </p>
              </div>

              <div>
                <h5 className="font-bold text-xs uppercase tracking-wider text-brand-slate mb-2">
                  Áreas de Especialidad:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedMember.specialties.map((spec: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2 rounded border border-slate-200">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedMember.education && (
                <div>
                  <h5 className="font-bold text-xs uppercase tracking-wider text-brand-slate mb-1">
                    Formación Académica y Acreditaciones:
                  </h5>
                  <ul className="list-disc list-inside text-xs text-slate-700 space-y-0.5">
                    {selectedMember.education.map((edu: string, i: number) => (
                      <li key={i}>{edu}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Modal>
        )}
      </Container>
    </section>
  );
};
