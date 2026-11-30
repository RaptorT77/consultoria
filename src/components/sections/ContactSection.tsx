import React, { useState } from 'react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { SITE_METADATA } from '../../content/siteData';
import { MapPin, Mail, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceType: 'turnaround',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'El nombre del solicitante es requerido';
    if (!formData.company.trim()) errs.company = 'La empresa o planta es requerida';
    if (!formData.email.trim()) {
      errs.email = 'El correo electrónico es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Ingrese un formato de correo corporativo válido';
    }
    if (!formData.message.trim()) errs.message = 'Por favor describa brevemente el requerimiento técnico o problemática de línea';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 700);
    }
  };

  return (
    <section id="contacto" className="py-20 bg-brand-smoke border-b border-slate-200">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="accent" className="mb-3">
            ENLACE TÉCNICO Y ATENCIÓN INMEDIATA
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Agendar una Consulta Técnica de Planta
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-slate leading-relaxed">
            Póngase en contacto directo con nuestros directores de operaciones e ingeniería para programar un diagnóstico de línea o evaluación de turnaround en piso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Regional Hubs & Verified Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-brand-navy text-white p-8 rounded-xl shadow-lg border border-brand-navy">
              <h3 className="text-xl font-bold mb-2">Director Consulting Group</h3>
              <p className="text-xs text-brand-orange font-mono mb-6">
                {SITE_METADATA.logoPlaceholder}
              </p>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-1" />
                  <div>
                    <strong className="block text-white">Sede Monterrey, N.L.</strong>
                    <span className="text-gray-300 text-xs block">Cel / Teléfono de Enlace:</span>
                    <a href="tel:+528116929019" className="text-brand-orange font-bold hover:underline">
                      +52 81 1692 9019
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-1" />
                  <div>
                    <strong className="block text-white">Sede Puebla</strong>
                    <span className="text-gray-300 text-xs block">Oficina Operativa:</span>
                    <a href="tel:+522227896404" className="text-brand-orange font-bold hover:underline">
                      +52 222 789 6404
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-1" />
                  <div>
                    <strong className="block text-white">Sede Tijuana, B.C.</strong>
                    <span className="text-gray-300 text-xs block font-mono">
                      {SITE_METADATA.contacts.corporatePhonePlaceholder}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <Mail className="w-4 h-4 text-brand-orange" />
                    <span className="font-mono">{SITE_METADATA.contacts.commercialEmail}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <Mail className="w-4 h-4 text-brand-orange" />
                    <span className="font-mono">{SITE_METADATA.contacts.officerEmail}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>{SITE_METADATA.supportHotline}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 text-xs text-brand-slate space-y-2">
              <div className="flex items-center gap-2 text-brand-navy font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-brand-steel" />
                Gobernanza de Información
              </div>
              <p>
                Los números y correos provistos corresponden estrictamente al directorio técnico publicado en las páginas 1, 3, 5 y 8 del documento PDF oficial.
              </p>
            </div>
          </div>

          {/* Right Column: Executive Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy">
                  Solicitud Técnica Registrada
                </h3>
                <p className="text-sm text-brand-slate max-w-md mx-auto leading-relaxed">
                  Hemos recibido sus datos para la empresa <strong className="text-brand-navy">{formData.company}</strong>. Un especialista técnico se pondrá en contacto al correo <strong className="text-brand-navy">{formData.email}</strong> en un lapso no mayor a 24 horas.
                </p>
                <div className="pt-4">
                  <Button
                    variant="primary"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        company: '',
                        email: '',
                        phone: '',
                        serviceType: 'turnaround',
                        message: '',
                      });
                    }}
                  >
                    Enviar Otra Solicitud
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                      Nombre Completo *
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ej. Ing. Roberto Mendoza"
                      className={`w-full text-sm px-3.5 py-2.5 rounded-md border ${
                        errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-brand-steel'
                      } focus:outline-none focus:ring-2`}
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                      Empresa / Planta Industrial *
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Ej. Planta Estampado Saltillo"
                      className={`w-full text-sm px-3.5 py-2.5 rounded-md border ${
                        errors.company ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-brand-steel'
                      } focus:outline-none focus:ring-2`}
                    />
                    {errors.company && <p className="text-xs text-red-600 mt-1">{errors.company}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                      Correo Corporativo *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="nombre@empresa.com"
                      className={`w-full text-sm px-3.5 py-2.5 rounded-md border ${
                        errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-brand-steel'
                      } focus:outline-none focus:ring-2`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                      Teléfono de Contacto
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+52 (___) ___-____"
                      className="w-full text-sm px-3.5 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-steel"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="serviceType" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                    Área o Tipo de Intervención Requerida
                  </label>
                  <select
                    id="serviceType"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full text-sm px-3.5 py-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-steel bg-white text-brand-navy"
                  >
                    <option value="turnaround">Programa Turnaround de Línea (Bloque 2.5 meses)</option>
                    <option value="automatizacion">Automatización, Robótica, PLC y Digital Twin</option>
                    <option value="mantenimiento">Mantenimiento Industrial + Cuadrillas TPM 24/7</option>
                    <option value="consultoria">Consultoría Administrativa vs KPIs & Lean/Six Sigma</option>
                    <option value="diseno">Diseño Mecánico, CAD y Optimización de Herramentales</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                    Descripción del Requerimiento o Problemática de Línea *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describa el estado actual de la línea, cuellos de botella, estaciones críticas o métricos esperados..."
                    className={`w-full text-sm px-3.5 py-2.5 rounded-md border ${
                      errors.message ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-brand-steel'
                    } focus:outline-none focus:ring-2`}
                  />
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full justify-center"
                  >
                    {isSubmitting ? (
                      'Procesando Solicitud...'
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Enviar Solicitud a Dirección Técnica
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
