export default async function sitemap() {
  const baseUrl = "https://ieeedamietta.org";
  const lastModified = new Date().toISOString().split("T")[0];

  const routes = [
    // Main pages
    { url: `${baseUrl}`, priority: 1.0, changeFrequency: "daily" },
    { url: `${baseUrl}/events`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${baseUrl}/blogs`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/register`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${baseUrl}/login`, priority: 0.7, changeFrequency: "monthly" },

    // Society Track Hubs
    { url: `${baseUrl}/tracks/ras`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/pes`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/cs`, priority: 0.9, changeFrequency: "weekly" },

    // Individual Workshop Track pages
    { url: `${baseUrl}/tracks/micro`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/automation`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/basic-electronics`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/electronics`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/embedded`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/solid`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/ansys`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/mps`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/design`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${baseUrl}/tracks/cp`, priority: 0.8, changeFrequency: "weekly" },
  ];

  return routes.map((item) => ({
    ...item,
    lastModified,
  }));
}
