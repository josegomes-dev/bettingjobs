import { rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
const dir = process.argv[2] || 'dist-be';
if (!['dist','dist-be'].includes(dir)) throw new Error('Unexpected output directory');
await rename(join(dir,'be.html'), join(dir,'index.html'));
await writeFile(join(dir,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: https://www.bettingjobs.be/sitemap.xml\n');
await writeFile(join(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://www.bettingjobs.be/</loc></url><url><loc>https://www.bettingjobs.be/fr/</loc></url></urlset>\n');
execFileSync(process.execPath,['scripts/generate-pages.mjs',dir,'BE'],{stdio:'inherit'});
