// Gera sitemap.xml com todas as páginas públicas e cada imóvel ativo do painel.
// Uso: node tools/gerar-sitemap.js   (rodar de novo depois de cadastrar imóveis)
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://kaiofs.com.br/';
const hoje = new Date().toISOString().slice(0, 10);

// data da última alteração do arquivo no git (ou hoje, se ainda não foi commitado)
const dataGit = f => {
  try {
    const d = execSync(`git log -1 --format=%cs -- "${f}"`, { cwd: ROOT }).toString().trim();
    const sujo = execSync(`git status --porcelain -- "${f}"`, { cwd: ROOT }).toString().trim();
    return sujo || !d ? hoje : d;
  } catch { return hoje; }
};

// mesma regra de id do imoveis.js
const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const xml = s => s.replace(/&/g, '&amp;');

const FORA = ['admin.html', '404.html', 'obrigado.html', 'imovel.html'];
const PRIORIDADE = { 'index.html': '1.0', 'lancamentos.html': '0.9', 'estilo-lapa.html': '0.9', 'patio-central-galeria.html': '0.9', 'comprar.html': '0.9', 'privacidade.html': '0.3' };

const urls = [];
fs.readdirSync(ROOT)
  .filter(f => f.endsWith('.html') && !FORA.includes(f) && !/^google[0-9a-f]+\.html$/.test(f))
  .sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)))
  .forEach(f => urls.push({ loc: SITE + (f === 'index.html' ? '' : f), lastmod: dataGit(f), priority: PRIORIDADE[f] || '0.8' }));

let imoveis = 0;
for (const fin of ['venda', 'aluguel', 'comercial']) {
  const arq = path.join(ROOT, 'data', fin + '.json');
  if (!fs.existsSync(arq)) continue;
  const lista = JSON.parse(fs.readFileSync(arq, 'utf8'));
  const mod = dataGit('data/' + fin + '.json');
  const seen = {};
  (Array.isArray(lista) ? lista : []).filter(i => i && i.titulo && i.ativo !== false).forEach(i => {
    let id = slug(i.titulo) || 'imovel';
    if (seen[id]) id += '-' + (++seen[id]); else seen[id] = 1;
    urls.push({ loc: `${SITE}imovel.html?f=${fin}&id=${encodeURIComponent(id)}`, lastmod: mod, priority: '0.6' });
    imoveis++;
  });
}

const out = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${xml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), out);
console.log(`sitemap.xml: ${urls.length - imoveis} páginas + ${imoveis} imóveis`);
