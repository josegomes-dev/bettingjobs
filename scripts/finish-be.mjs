import { rename, writeFile } from 'node:fs/promises';
await rename('dist-be/be.html','dist-be/index.html');
await writeFile('dist-be/robots.txt','User-agent: *\nAllow: /\nSitemap: https://www.bettingjobs.be/sitemap.xml\n');
await writeFile('dist-be/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://www.bettingjobs.be/</loc></url><url><loc>https://www.bettingjobs.be/fr/</loc></url></urlset>\n');
