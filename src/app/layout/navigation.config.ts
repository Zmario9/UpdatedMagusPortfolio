export interface NavItem {
  label: string;
  href: string;
  isHighlighted?: boolean;
}

export const DEFAULT_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Tecnologías', href: '#tecnologias' },
  { label: 'Mis proyectos', href: '#mis-proyectos' },
  { label: 'Certificaciones', href: '#certificaciones' },
  { label: 'Contactos', href: '#contactos', isHighlighted: true },
];