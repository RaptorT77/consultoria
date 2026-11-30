export interface ServiceItem {
  id: string;
  traceId: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
}

export interface ClientReference {
  name: string;
  category: 'Automotriz OEM' | 'Tier 1 / Proveedores' | 'Industrial y Alimentos' | 'Sector Público e Infraestructura' | 'Certificaciones Técnicas' | string;
  note?: string;
  logoImage?: string;
}

export interface TeamMember {
  id: string;
  traceId: string;
  name: string;
  role: string;
  division: string;
  phone?: string;
  email?: string;
  image: string;
  imageAlt: string;
  bio: string;
  specialties: string[];
  education?: string[];
}

export interface CaseStudy {
  id: string;
  traceId: string;
  title: string;
  client: string;
  dateStart: string;
  dateEnd: string;
  summary: string;
  beforeConditions: string[];
  todayResults: string[];
  productivityIncrease: string;
  unitsDaily: string;
  shiftStructure: string;
  diagramImage: string;
  dashboardImage: string;
}

export interface TurnaroundScope {
  traceId: string;
  duration: string;
  teamAllocation: string;
  guarantee: string;
  diagnosticsGuarantee: string;
  included: string[];
  notIncluded: string[];
}
