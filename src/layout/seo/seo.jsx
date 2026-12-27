import { useLocation } from "react-router";
import { routesConfig } from "../../data/routes.config";
import { companyConfig } from "../../data/company.config";

export function SEO() {
  const { pathname } = useLocation();

  const path = pathname.replace(/\/+$/, "") || "/";
  const page = routesConfig.find((page) => page.path === path);

  if (!page) {
    return (
      <>
        <title>Page Not Found | {companyConfig.name}</title>
        <meta name="robots" content="noindex" />
      </>
    );
  }

  const { seo } = page;

  const title = `${seo.title} | ${companyConfig.name}`;
  const url = new URL(path, companyConfig.domain).href;

  const imagePath = seo.image || companyConfig.branding.shareImg;
  const image = imagePath
    ? new URL(imagePath, companyConfig.domain).href
    : null;

  return (
    <>
      {/* General SEO */}
      <title>{title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={companyConfig.name} />
      <meta property="og:locale" content="en_GB" />
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={seo.description} />
      {image && <meta name="twitter:image" content={image} />}
    </>
  );
}
