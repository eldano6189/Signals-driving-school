import { useLocation } from "react-router";
import { routes } from "../../data/routes";

export function SEO() {
  const { pathname } = useLocation();

  const path = pathname.replace(/\/+$/, "") || "/";
  const page = routes.pages.find((page) => page.path === path);

  if (!page) {
    return (
      <>
        <title>Page Not Found</title>
        <meta name="robots" content="noindex" />
      </>
    );
  }

  const title = `${page.title} | ${routes.companyName}`;
  const url = new URL(path, routes.companyDomain).href;
  const image = new URL(
    page.companyImage ?? routes.companyImage,
    routes.companyDomain,
  ).href;

  return (
    <>
      {/* General SEO */}
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />

      {/* Social media */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={routes.siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
    </>
  );
}
