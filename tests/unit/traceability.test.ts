import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import {
  SITE_METADATA,
  CORE_SERVICES,
  CLIENT_REFERENCES,
  CASE_STUDY_VW,
  LEADERSHIP_TEAM,
  TURNAROUND_SCOPE
} from '../../src/content/siteData';

describe('Matriz de Trazabilidad y Datos Factuales', () => {
  it('debe mantener el nombre oficial institucional exacto', () => {
    expect(SITE_METADATA.brandName).toBe('Director Consulting Group');
    expect(SITE_METADATA.logoPlaceholder).toBe('[Insertar logotipo oficial de Director Consulting Group]');
  });

  it('debe contener los 4 servicios core del PDF con IDs de trazabilidad', () => {
    expect(CORE_SERVICES).toHaveLength(4);
    CORE_SERVICES.forEach((service) => {
      expect(service.traceId).toMatch(/^CT-\d{3}$/);
      expect(service.title).toBeTruthy();
      expect(service.capabilities.length).toBeGreaterThan(0);
    });
  });

  it('debe validar la existencia física de todas las imágenes optimizadas del PDF', () => {
    const publicDir = path.resolve(__dirname, '../../public');

    // 1. Core Services Images
    CORE_SERVICES.forEach((s) => {
      const imgPath = path.join(publicDir, s.image);
      expect(fs.existsSync(imgPath), `La imagen ${s.image} debe existir en el disco`).toBe(true);
    });

    // 2. Leadership Team Images
    LEADERSHIP_TEAM.forEach((m) => {
      const imgPath = path.join(publicDir, m.image);
      expect(fs.existsSync(imgPath), `La foto ${m.image} debe existir en el disco`).toBe(true);
    });

    // 3. Case Study Images
    const diagramPath = path.join(publicDir, CASE_STUDY_VW.diagramImage);
    const dashboardPath = path.join(publicDir, CASE_STUDY_VW.dashboardImage);
    expect(fs.existsSync(diagramPath), 'El diagrama de flujo debe existir').toBe(true);
    expect(fs.existsSync(dashboardPath), 'El dashboard SCADA debe existir').toBe(true);

    // 4. Client Reference Logos
    CLIENT_REFERENCES.forEach((c) => {
      if (c.logoImage) {
        const logoPath = path.join(publicDir, c.logoImage);
        expect(fs.existsSync(logoPath), `El logotipo ${c.logoImage} de ${c.name} debe existir en el disco`).toBe(true);
      }
    });
  });

  it('debe registrar el caso de éxito de Línea 7 VW con datos exactos del PDF', () => {
    expect(CASE_STUDY_VW.traceId).toBe('CT-022');
    expect(CASE_STUDY_VW.productivityIncrease).toBe('+35%');
    expect(CASE_STUDY_VW.beforeConditions.length).toBeGreaterThan(5);
    expect(CASE_STUDY_VW.todayResults.length).toBeGreaterThan(4);
  });

  it('debe reflejar el alcance y propuesta con bloque mínimo de 2.5 meses', () => {
    expect(TURNAROUND_SCOPE.duration).toContain('2.5 meses');
    expect(TURNAROUND_SCOPE.guarantee).toContain('Actual + X%');
  });

  it('debe contener referencias reales de fabricantes automotrices', () => {
    const clients = CLIENT_REFERENCES.map((c) => c.name);
    expect(clients).toContain('Volkswagen');
    expect(clients).toContain('Ford');
    expect(clients).toContain('Nissan');
    expect(clients).toContain('Magna');
  });
});
