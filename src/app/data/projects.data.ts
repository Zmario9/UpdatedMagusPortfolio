export type ProjectCategory = 'web' | 'game';
export type ProjectFilter = 'all' | ProjectCategory;

export interface ProjectItem {
  readonly id: string;
  readonly category: ProjectCategory;
  readonly categoryLabel: string;
  readonly title: string;
  readonly stack: readonly string[];
  readonly description: string;
  readonly icon: string;
  readonly thumbUrl: string;
  readonly gifUrl: string;
}

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    id: 'building-house',
    category: 'web',
    categoryLabel: 'Página web',
    title: 'Building a House',
    stack: ['SCSS', 'HTML5'],
    description:
      'Uno de los primeros proyectos hechos con SCSS; un modelo de página web de construcción de casas.',
    icon: 'home_work',
    thumbUrl: 'assets/projects/thumbs/buildHouse.PNG',
    gifUrl: 'assets/projects/gifs/BuildingAHouse.gif',
  },
  {
    id: 'natural-foods',
    category: 'web',
    categoryLabel: 'Página web',
    title: 'Natural Foods',
    stack: ['SCSS', 'HTML5'],
    description: 'Modelo de página web de comidas naturales maquetado enteramente con SCSS.',
    icon: 'eco',
    thumbUrl: 'assets/projects/thumbs/naturalFoods.PNG',
    gifUrl: 'assets/projects/gifs/NaturalFoods.gif',
  },
  {
    id: 'education-page',
    category: 'web',
    categoryLabel: 'Página web',
    title: 'Education Page',
    stack: ['SCSS', 'HTML5'],
    description: 'Modelo web de una página de educación infantil hecho enteramente con SCSS.',
    icon: 'school',
    thumbUrl: 'assets/projects/thumbs/EducationPage2.PNG',
    gifUrl: 'assets/projects/gifs/EducationBoring.gif',
  },
  {
    id: 'clon-mercadolibre',
    category: 'web',
    categoryLabel: 'Página web',
    title: 'Prototipo tienda (Clon MercadoLibre)',
    stack: ['Angular', 'TypeScript'],
    description:
      'Clon de tienda online hecho con Angular donde al seleccionar un producto se muestran sus características, precio y detalles.',
    icon: 'shopping_bag',
    thumbUrl: 'assets/projects/thumbs/ClonePrototypeShop.PNG',
    gifUrl: 'assets/projects/gifs/MercadoLibreClone.gif',
  },
  {
    id: 'agencia-marketing',
    category: 'web',
    categoryLabel: 'Página web',
    title: 'Agencia de Marketing',
    stack: ['CSS3', 'HTML5'],
    description:
      'Modelo web que provee información sobre servicios de Marketing Digital, hecho enteramente en CSS.',
    icon: 'campaign',
    thumbUrl: 'assets/projects/thumbs/AgentesWeb.PNG',
    gifUrl: 'assets/projects/gifs/AgenciaOK.gif',
  },
  {
    id: 'portafolio-simple',
    category: 'web',
    categoryLabel: 'Página web',
    title: 'Portafolio simple',
    stack: ['CSS Responsive', 'HTML5'],
    description:
      'Portafolio responsive hecho enteramente en CSS, adaptable a cualquier dispositivo.',
    icon: 'web',
    thumbUrl: 'assets/projects/thumbs/Portfolio1Template.PNG',
    gifUrl: 'assets/projects/gifs/PortfolioModel.gif',
  },
  {
    id: 'modelo-2-portafolio',
    category: 'web',
    categoryLabel: 'Página web',
    title: 'Modelo 2 de Portafolio',
    stack: ['CSS Responsive', 'HTML5'],
    description: 'Portafolio responsive minimalista con recursos visuales personalizados.',
    icon: 'devices',
    thumbUrl: 'assets/projects/thumbs/PortfolioTemplate3.PNG',
    gifUrl: 'assets/projects/gifs/PortfolioModel2.gif',
  },
  {
    id: 'juego-memoria',
    category: 'game',
    categoryLabel: 'Videojuego',
    title: 'Juego de memoria',
    stack: ['Angular', 'TypeScript', 'HTML', 'CSS'],
    description: 'Primer videojuego desarrollado usando HTML, CSS y Angular con TypeScript.',
    icon: 'sports_esports',
    thumbUrl: 'assets/projects/thumbs/MemoryCard.PNG',
    gifUrl: 'assets/projects/gifs/MemoryCard.gif',
  },
];