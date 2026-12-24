export interface CertificationItem {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly institution: string;
  readonly detail: string;
  readonly imageUrl: string;
}

export const CERTIFICATIONS_DATA: readonly CertificationItem[] = [
  {
    id: 'programador',
    number: '01',
    title: 'Programador (Fundamentos de Programación)',
    institution: 'CADIF1 — Academia de Software',
    detail:
      'Certificación en lógica algorítmica, estructuras de datos básicas y fundamentos sólidos de programación.',
    imageUrl: 'assets/certificates/fundamentos.jpg',
  },
  {
    id: 'frontend-junior',
    number: '02',
    title: 'Desarrollador Front-End Junior',
    institution: 'CADIF1 — Academia de Software',
    detail:
      'Maquetación web semántica, diseño responsivo, estilizado moderno y bases interactivas en navegador.',
    imageUrl: 'assets/certificates/junior.jpg',
  },
  {
    id: 'frontend-master',
    number: '03',
    title: 'Desarrollador Front-End Master',
    institution: 'CADIF1 — Academia de Software',
    detail:
      'Arquitectura Front-End avanzada con preprocesadores, JavaScript asíncrono, TypeScript y frameworks modernos.',
    imageUrl: 'assets/certificates/master.jpg',
  },
];