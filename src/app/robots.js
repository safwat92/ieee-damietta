export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard/", "/profile/", "/api/"],
    },
    sitemap: "https://ieeedamietta.org/sitemap.xml",
  };
}
