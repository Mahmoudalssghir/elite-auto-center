const siteUrl = 'https://eliteautocenter.se'

function generateSiteMap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
  </url>
  <url>
    <loc>${siteUrl}/booking</loc>
  </url>
  <url>
    <loc>${siteUrl}/services</loc>
  </url>
  <url>
    <loc>${siteUrl}/about</loc>
  </url>
  <url>
    <loc>${siteUrl}/contact</loc>
  </url>
</urlset>`
}

export async function getServerSideProps({ res }) {
  const sitemap = generateSiteMap()

  res.setHeader('Content-Type', 'text/xml')
  res.write(sitemap)
  res.end()

  return { props: {} }
}

export default function SiteMap() {
  return null
}
