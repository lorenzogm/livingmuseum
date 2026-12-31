// Articles content and types

// Import individual article data (chronologically sorted - newest first)
import feliz2027Data from '../../public/content/articles/feliz-2027/feliz-2027.json';
import estamosDeVueltaData from '../../public/content/articles/estamos-de-vuelta/estamos-de-vuelta.json';
import convocatoriaResidenciasArtisticas2627Data from '../../public/content/articles/convocatoria-residencias-artisticas-living-museum-26-27/convocatoria-residencias-artisticas-living-museum-26-27.json';
import caleidoscopicaExposicionFinalData from '../../public/content/articles/caleidoscopica-exposicion-final-terceras-residencias-artisticas/caleidoscopica-exposicion-final-terceras-residencias-artisticas.json';
import tallerEstampacionBotanicaData from '../../public/content/articles/taller-estampacion-botanica/taller-estampacion-botanica.json';
import convocatoriaResidenciasData from '../../public/content/articles/convocatoria-residencias-living-museum-25-26/convocatoria-residencias-living-museum-25-26.json';
import microcosmosEcotonosUniversosData from '../../public/content/articles/microcosmos-ecotonos-universos-exposicion-final/microcosmos-ecotonos-universos-exposicion-final.json';
import elDespliegueDeLaPausaData from '../../public/content/articles/el-despliegue-de-la-pausa-exposicion-final/el-despliegue-de-la-pausa-exposicion-final.json';
import premioRetoSolidarioData from '../../public/content/articles/premio-reto-solidario/premio-reto-solidario.json';
import entrevistaRadioData from '../../public/content/articles/entrevista-en-radio-onda-cero/entrevista-en-radio-onda-cero.json';
import presentacionOficialData from '../../public/content/articles/presentacion-oficial-de-living-museum-madrid/presentacion-oficial-de-living-museum-madrid.json';

// Article interfaces
export interface ArticleGalleryItem {
  image: string;
  caption: string;
  alt: string;
  fit?: 'cover' | 'contain';
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  featuredImage: string;
  excerpt: string;
  date: string;
  dateFormatted: string;
  category: string;
  tags: string[];
  url: string;
  content: string[];
  gallery: ArticleGalleryItem[];
  audioFile?: string;
  videoUrl?: string;
}

export interface ArticlesPageContent {
  title: string;
  subtitle: string;
  description: string;
  articles: Article[];
}

// Combine all articles (chronologically sorted - newest first)
const allArticles: Article[] = [
  feliz2027Data as Article,
  estamosDeVueltaData as Article,
  convocatoriaResidenciasArtisticas2627Data as Article,
  caleidoscopicaExposicionFinalData as Article,
  tallerEstampacionBotanicaData as Article,
  convocatoriaResidenciasData as Article,
  microcosmosEcotonosUniversosData as Article,
  elDespliegueDeLaPausaData as Article,
  premioRetoSolidarioData as Article,
  entrevistaRadioData as Article,
  presentacionOficialData as Article,
];

// Page content
export const articlesPageContent: ArticlesPageContent = {
  title: "Noticias",
  subtitle: "Descubre nuestras últimas novedades",
  description: "Mantente al día con las últimas noticias, eventos y logros de Living Museum Madrid. Desde exposiciones y premios hasta entrevistas y presentaciones oficiales.",
  articles: allArticles,
};

// Export individual functions
export const getAllArticles = (): Article[] => {
  return allArticles;
};

export const getArticleBySlug = (slug: string): Article | null => {
  return allArticles.find(article => article.slug === slug) || null;
};

export const getArticlesByCategory = (category: string): Article[] => {
  return allArticles.filter(article => article.category === category);
};

export const getArticlesByTag = (tag: string): Article[] => {
  return allArticles.filter(article => article.tags.includes(tag));
};

export const getFeaturedArticles = (limit: number = 4): Article[] => {
  return allArticles.slice(0, limit);
};

// Export data for use in other modules
export {
  feliz2027Data,
  estamosDeVueltaData,
  convocatoriaResidenciasArtisticas2627Data,
  caleidoscopicaExposicionFinalData,
  tallerEstampacionBotanicaData,
  convocatoriaResidenciasData,
  microcosmosEcotonosUniversosData,
  elDespliegueDeLaPausaData,
  premioRetoSolidarioData,
  entrevistaRadioData,
  presentacionOficialData,
};
