export type Seo = {
  title: string;
  description: string;
  canonical: string;
  robots?: string;
};

export function applySeo(seo: Seo) {
  document.title = seo.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", seo.description);
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", seo.canonical);
  let robots = document.querySelector('meta[name="robots"]');
  if (seo.robots) {
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", seo.robots);
  } else if (robots) {
    robots.remove();
  }
}
