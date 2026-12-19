// Gera lancamentos.html e uma página por empreendimento a partir dos dados abaixo.
// Uso: node tools/gerar-lancamentos.js   (rodar na pasta do site)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://kaiofs.com.br/';
const WA = '5511989008162';

const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const EMP = [
  {
    slug: 'estilo-lapa',
    nome: 'Estilo Lapa',
    pasta: 'imagens/lancamentos/lapa/',
    selo: 'Lançamento',
    seo: 'Apartamentos de 1 e 2 dorms. na Lapa',
    resumo: 'Apartamentos de 1 e 2 dormitórios na Lapa, com opção de suíte, varanda grill* e mais de 15 itens de lazer, ao lado da estação Domingos de Moraes da CPTM.',
    chamada: 'Mais mobilidade, <span>mais tempo para viver.</span>',
    bairro: 'Vila Anastácio · Lapa · São Paulo/SP',
    endereco: 'Rua Fortunato Ferraz, 1251 · Vila Anastácio, São Paulo/SP',
    stand: 'Rua Fortunato Ferraz, 1141 · Vila Anastácio',
    mapa: 'Rua Fortunato Ferraz, 1251, Vila Anastácio, São Paulo - SP',
    parceria: 'Riva Incorporadora + Abytá · Grupo Direcional',
    numeros: [
      ['ti-bed', '1 e 2 dorms.', 'com opção de suíte'],
      ['ti-ruler-2', '25 a 43 m²', 'área privativa'],
      ['ti-building', '2 torres', 'térreo + 24 andares'],
      ['ti-train', '3 min', 'da estação Domingos de Moraes'],
    ],
    selos: ['HIS-2', 'R2V', 'Use seu FGTS'],
    sobre: [
      'Viver na Lapa é viver em um bairro consolidado, com menos deslocamento e mais tempo para a vida. O Estilo Lapa foi pensado para quem valoriza mobilidade, infraestrutura e acesso fácil a tudo.',
      'São 678 apartamentos em 2 torres, com plantas inteligentes: cozinha integrada ao living, ventilação e iluminação natural e varanda como extensão do apartamento. Uma parceria da Riva com a Abytá, empresas do Grupo Direcional.',
    ],
    ficha: [
      ['Endereço', 'Rua Fortunato Ferraz, 1251 · Vila Anastácio'],
      ['Terreno', '4.239,87 m²'],
      ['Torres', '2 torres residenciais · térreo + 24 pavimentos'],
      ['Unidades', '678 (575 HIS-2 e 103 R2V)'],
      ['Por andar', 'Torre 1: 12 · Torre 2: 16'],
      ['Tipologias', '1 dorm. c/ varanda · 2 dorms. · 2 dorms. c/ varanda · 2 dorms. c/ suíte e varanda'],
      ['Vagas', '48 vagas de carro, sendo 2 PcD'],
      ['Sistema construtivo', 'Parede de concreto'],
      ['Pé-direito', '2,52 m (2,30 m nos banheiros)'],
    ],
    plantas: [
      ['planta-1d-25', '1 dorm. com varanda grill', '25,77 m²', 'Meio · Torre 2'],
      ['planta-2d-33', '2 dorms.', '33,72 m²', 'Meio · Torre 1'],
      ['planta-2d-37p', '2 dorms. com varanda grill', '37,04 m²', 'Ponta · Torres 1 e 2'],
      ['planta-2d-37', '2 dorms.', '37,86 m²', 'Meio · Torres 1 e 2'],
      ['planta-2d-40', '2 dorms. com varanda grill', '40,11 m²', 'Meio · Torre 2'],
      ['planta-2d-43', '2 dorms. com suíte e varanda grill', '43,22 m²', 'Meio · Torre 1'],
    ],
    fotos: [
      ['fachada', 'Fachada'], ['piscina', 'Piscina'], ['churrasqueira', 'Churrasqueira'], ['festas', 'Salão de festas'],
      ['academia', 'Academia'], ['pilates', 'Espaço pilates'], ['quadra', 'Quadra'], ['playground', 'Playground'],
      ['brinquedoteca', 'Brinquedoteca'], ['jogos', 'Salão de jogos'], ['pet-place', 'Pet place'], ['pet-care', 'Pet care'],
      ['minimercado', 'Minimercado'], ['decorado-sala', 'Living decorado'], ['implantacao', 'Implantação'],
    ],
    lazer: ['Piscina adulto', 'Piscina infantil', 'Solário', 'Churrasqueira', 'Espaço gourmet', 'Salão de festas adulto', 'Salão de festas infantil',
      'Brinquedoteca', 'Playground', 'Play aventura', 'Salão de jogos adulto', 'Salão de jogos infantil', 'Academia', 'Espaço pilates',
      'Fitness externo', 'Quadra', 'Pet place', 'Pet care', 'Minimercado', 'Hall social', 'Portaria 24 horas'],
    diferenciais: ['Varanda com ponto grill e possibilidade de fechamento*', 'Infra para ar-condicionado nos dormitórios', 'Fogão a gás e infra para chuveiro a gás**',
      'Bacia com dual flush e torneiras com arejador', 'Cozinha integrada ao living', 'Ventilação e iluminação natural'],
    perto: [
      ['ti-train', 'Estação Domingos de Moraes (CPTM)', '3 min'],
      ['ti-road', 'Marginal Tietê', '5 min'],
      ['ti-shopping-cart', 'Assaí Atacadista', '10 min'],
      ['ti-building-store', 'Shopping Tietê Plaza', '18 min'],
      ['ti-trees', 'Parque Villa-Lobos', 'Zona Oeste'],
      ['ti-basket', 'Mercado Municipal da Lapa', 'Lapa'],
    ],
    pertoNota: 'Tempos estimados informados no material da incorporadora.',
    video: '8SM-NFnvjGo',
    faq: [
      ['Quem pode comprar uma unidade HIS-2?', 'As unidades HIS-2 são destinadas a famílias com renda mensal de 3 a 6 salários mínimos e seguem o teto de preço da lei (atualmente R$ 383.636,74). As unidades R2V não têm limite de renda. Eu verifico com você em qual se encaixa.'],
      ['Posso usar o FGTS?', 'Sim, o FGTS pode ajudar na entrada ou a reduzir as parcelas, conforme as regras vigentes e a aprovação do banco.'],
      ['Posso fechar a varanda com vidro?', 'Sim, o proprietário poderá fechar a varanda com vidro.'],
      ['Tem vaga de garagem?', 'O condomínio tem 48 vagas de carro, sendo 2 PcD. Consulte quais unidades têm vaga.'],
      ['Os apartamentos têm ar-condicionado?', 'Os dormitórios têm infraestrutura para ar-condicionado split (ponto de força, carga e espera para dreno).'],
    ],
    notas: '*Consulte as unidades disponíveis com varanda grill. **O chuveiro a gás atende parte dos finais de cada torre; os demais são elétricos.',
    legal: 'ESTILO LAPA. Ibatiba Empreendimentos Imobiliários Ltda. CNPJ nº 41.717.692/0001-70. Projeto aprovado pela Prefeitura Municipal de São Paulo, através do Alvará de Aprovação e Execução de Edificação Nova n.º 51924-25-SP-INT emitido em 08/12/2025, constituído por 678 unidades residenciais, sendo 575 unidades de categoria de uso HIS-2 (destinadas para famílias com renda mensal de 3 a 6 salários-mínimos), nos termos do artigo 46 da Lei Municipal nº 16.050/2014 e 103 unidades de categoria de uso R2V (sem limitador de renda). A comercialização de HIS (Habitação de Interesse Social) observará os limites de preço previstos na legislação, atualmente de R$ 383.636,74 (HIS-2). O projeto poderá sofrer alterações em função do desenvolvimento do projeto executivo. As áreas comuns serão entregues conforme o Memorial Descritivo. As imagens e vistas são meramente ilustrativas e referenciais, sujeitas a alteração, e não representam fotografias exatas do empreendimento. A vegetação será entregue implantada no porte de mudas, conforme definido no projeto paisagístico. A comercialização ocorrerá após o Registro do Memorial de Incorporação perante o Cartório de Registro de Imóveis competente. Consulte condições.',
  },
  {
    slug: 'patio-central-galeria',
    nome: 'Pátio Central Galeria',
    pasta: 'imagens/lancamentos/galeria/',
    selo: 'Obras aceleradas',
    seo: 'Apartamentos de 2 dorms. no Cambuci',
    resumo: 'Apartamentos de 2 dormitórios com varanda, opção de suíte e vaga, dentro do Pátio Central, o bairro planejado do Cambuci, perto do metrô e da região central de São Paulo. Obras em ritmo acelerado, com previsão de entrega antes do prazo.',
    chamada: 'Obras em ritmo acelerado, <span>com entrega prevista antes do prazo.</span>',
    bairro: 'Cambuci · São Paulo/SP',
    endereco: 'Rua Junqueira Freire, 263 · Cambuci, São Paulo/SP',
    stand: 'Rua do Lavapés, 463 · Cambuci',
    mapa: 'Rua Junqueira Freire, 263, Cambuci, São Paulo - SP',
    parceria: 'Riva Incorporadora · Grupo Direcional',
    numeros: [
      ['ti-bed', '2 dorms.', 'com opção de suíte'],
      ['ti-ruler-2', '36 a 44 m²', 'com terraço coberto'],
      ['ti-building', '3 torres', '670 apartamentos'],
      ['ti-crane', 'Obras aceleradas', 'entrega antes do prazo'],
    ],
    selos: ['Bairro planejado', 'R2V', 'Use seu FGTS'],
    sobre: [
      'O Pátio Central é um bairro planejado no Cambuci, onde já vivem mais de 3 mil pessoas. Tem fácil acesso ao metrô e às principais vias de São Paulo, com serviços, escolas e faculdades por perto.',
      'O Galeria é a nova etapa do bairro: 3 torres com projeto de arquitetura do RubioLuongo Arquitetos, paisagismo do Studio Nanda Gomez e lazer completo, com piscinas, beach tennis com arquibancada, coworking e home market.',
    ],
    ficha: [
      ['Obras', 'Em ritmo acelerado, com previsão de entrega antes do prazo'],
      ['Endereço', 'Rua Junqueira Freire, 263 · Cambuci'],
      ['Terreno', '7.635,97 m²'],
      ['Torres', '3 torres · térreo + 24 (A e B) e térreo + 23 (C)'],
      ['Unidades', '670 apartamentos (R2V)'],
      ['Tipologias', '2 dorms. com terraço coberto (36 a 38 m²) · 2 dorms. com suíte e terraço coberto (43 e 44 m²)'],
      ['Vagas', '203 vagas de carro, 20 de moto e 10 de bicicleta'],
      ['Arquitetura', 'RubioLuongo Arquitetos'],
      ['Paisagismo', 'Studio Nanda Gomez'],
      ['Pé-direito', '2,50 m (2,30 m nos banheiros)'],
    ],
    plantas: [
      ['planta-meio-02', '2 dorms. com terraço', '36 a 38 m²', 'Tipo meio 02'],
      ['planta-meio-03', '2 dorms. com terraço', '36 a 38 m²', 'Tipo meio 03'],
      ['planta-ponta-02', '2 dorms. com terraço', '36 a 38 m²', 'Tipo ponta 02'],
      ['planta-meio-01', '2 dorms. com suíte e terraço', '43 e 44 m²', 'Tipo meio 01'],
      ['planta-ponta-01', '2 dorms. com suíte e terraço', '43 e 44 m²', 'Tipo ponta 01'],
    ],
    fotos: [
      ['fachada', 'Fachada'], ['portaria', 'Portaria'], ['piscina', 'Piscinas'], ['beach-tennis', 'Beach tennis com arquibancada'],
      ['churrasqueira', 'Churrasqueira'], ['gourmet', 'Espaço gourmet'], ['festas', 'Salão de festas'], ['fitness', 'Fitness'],
      ['coworking', 'Coworking'], ['hall-lounge', 'Hall lounge'], ['brinquedoteca', 'Brinquedoteca'], ['jogos', 'Salão de jogos'],
      ['playground', 'Playground'], ['pet-place', 'Pet place'], ['redario', 'Redário'], ['praca', 'Praça da leitura'], ['living', 'Living decorado'],
    ],
    lazer: ['Piscina adulto', 'Piscina infantil', 'Deck molhado', 'Solarium', 'Churrasqueira', 'Espaço gourmet', 'Gourmet externo', 'Salão de festas',
      'Brinquedoteca', 'Playground', 'Salão de jogos', 'Jogos externo', 'Fitness', 'Fitness externo', 'Beach tennis com arquibancada',
      'Hall/Coworking', 'Hall/Lounge', 'Home market', 'Praça da leitura', 'Pomar', 'Redário', 'Pet place', 'Bicicletário'],
    diferenciais: ['Áreas de lazer entregues equipadas e decoradas', 'Infra para Wi-Fi nas áreas comuns', 'Infra para ar-condicionado no dormitório principal',
      'Infra para aquecimento a gás no chuveiro', 'Tomada USB no dormitório principal e na sala', 'Bancada de granito e persiana de enrolar'],
    perto: [
      ['ti-barbell', 'Academia Panobianco', '1 min'],
      ['ti-school', 'SENAI Carlos Pasquale', '2 min'],
      ['ti-school', 'Colégio Marista', '3 min'],
      ['ti-paw', 'Petz Aclimação', '3 min'],
      ['ti-first-aid-kit', 'Hospital da Cruz Azul', '4 min'],
      ['ti-school', 'FIAP', '5 min'],
      ['ti-trees', 'Parque da Aclimação', '6 min'],
      ['ti-basket', 'Mercado Municipal', '7 min'],
      ['ti-shopping-cart', 'Carrefour Cambuci', '9 min'],
      ['ti-building-store', 'Shopping Pátio Paulista', '10 min'],
      ['ti-train', 'Metrô São Joaquim, Vergueiro e Liberdade', 'Linha 1-Azul'],
      ['ti-road', 'Av. do Estado, 23 de Maio e Radial Leste', 'acesso rápido'],
    ],
    pertoNota: 'Trajeto estimado de carro em condições ideais de tráfego, pelo Google Maps, segundo o material da incorporadora.',
    video: '',
    faq: [
      ['Posso usar o FGTS?', 'Sim, o FGTS pode ajudar na entrada ou a reduzir as parcelas, conforme as regras vigentes e a aprovação do banco.'],
      ['Tem vaga de garagem?', 'São 203 vagas descobertas no térreo, além de 20 para motos e 10 para bicicletas. Algumas unidades da Torre B têm vaga vinculada; as demais são autônomas. Consulte disponibilidade.'],
      ['Posso fechar o terraço com vidro?', 'O fechamento depois do Habite-se precisa ser aprovado na convenção do condomínio.'],
      ['Os apartamentos têm ar-condicionado?', 'Todas as unidades têm infraestrutura para 1 ponto de ar-condicionado no dormitório principal.'],
      ['Qual o sistema construtivo?', 'Parede de concreto, com algumas paredes internas em drywall.'],
    ],
    notas: '',
    legal: 'Pateo do Cambuci Lote 06 Empreendimentos e Participações Ltda. (CNPJ nº 53.873.806/0001-50). O empreendimento faz parte do complexo denominado Pátio Central, desenvolvido em 2 (duas) fases, sendo a primeira composta por 6 (seis) empreendimentos e a segunda por 12 (doze). A incorporadora reserva-se o direito de não construir e não comercializar os demais empreendimentos que compõem o Pátio Central e sua infraestrutura, incluindo a praça e o centro comercial. Projeto Modificativo de Alvará de Aprovação e Execução de Edificação Nova nº 2017/25034-08, publicado em 14/10/2024. A incorporadora informa existir o processo judicial nº 1000995-02.2021.8.26.0053, no qual chegou a ser concedida liminar, suspensa em decisão dada no recurso nº 2014407-45.2021.8.26.0000, autorizando o regular prosseguimento dos 6 (seis) empreendimentos da primeira fase. Material sujeito a alterações decorrentes de questões legais, por exigências de órgãos públicos e do desenvolvimento do projeto executivo. As imagens são meramente ilustrativas; móveis e decoração não fazem parte do contrato. A concessão de financiamento depende de análise do agente financiador; o uso do FGTS segue as condições vigentes. Vagas atribuídas a unidades específicas. O lançamento comercial está condicionado ao registro do memorial de incorporação. Consulte condições.',
  },
];

// ---------- cabeçalho e rodapé copiados de servicos.html ----------
const base = fs.readFileSync(path.join(ROOT, 'servicos.html'), 'utf8').replace(/^\uFEFF/, '');
const header = base.slice(base.indexOf('<header class="nav">'), base.indexOf('<main>'));
const footer = base.slice(base.indexOf('<footer class="foot">'), base.indexOf('<script src="script.js">'));
const iconLink = (base.match(/<link rel="icon"[^>]*>/) || [''])[0];

function head({ title, desc, url, img, imgAlt, extra = '' }) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:url" content="${SITE}${url}">
<meta name="theme-color" content="#0c1a2e">
<meta property="og:site_name" content="Kaio · Corretor de Imóveis">
<meta property="og:locale" content="pt_BR">
<meta property="og:image" content="${SITE}${img}">
<meta property="og:image:alt" content="${esc(imgAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}${img}">
${iconLink}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css">
<link rel="stylesheet" href="style.css">${extra}
</head>
<body>

${header}`;
}
const tail = `${footer}<a class="wa-float" href="https://wa.me/${WA}?text=Oi%20Kaio%2C%20vim%20pelo%20seu%20site!" target="_blank" rel="noopener" aria-label="Falar pelo WhatsApp"><i class="ti ti-brand-whatsapp"></i></a>
<script src="script.js"></script>
<script src="lancamentos.js"></script>
</body>
</html>
`;

// ---------- cartão usado na central e na home ----------
function cartao(e) {
  return `<a class="lanc reveal" href="${e.slug}.html">
        <div class="lanc__img"><img src="${e.pasta}fachada.jpg" alt="Fachada do ${esc(e.nome)}" loading="lazy" onerror="this.remove()"><span class="lanc__selo">${esc(e.selo)}</span></div>
        <div class="lanc__body">
          <p class="lanc__bairro"><i class="ti ti-map-pin"></i> ${esc(e.bairro)}</p>
          <h3>${esc(e.nome)}</h3>
          <p>${esc(e.resumo)}</p>
          <ul class="lanc__nums">${e.numeros.map(n => `<li><i class="ti ${n[0]}"></i>${esc(n[1])}</li>`).join('')}</ul>
          <span class="lanc__go">Ver empreendimento <i class="ti ti-arrow-right"></i></span>
        </div>
      </a>`;
}
exports.cartao = cartao;

// ---------- página de cada empreendimento ----------
function pagina(e) {
  const msg = `Olá, Kaio! Tenho interesse no *${e.nome}* (${e.bairro}).\nQuero receber valores, plantas disponíveis e condições de pagamento.\n🔗 ${SITE}${e.slug}.html`;
  const msgVisita = `Olá, Kaio! Quero agendar uma visita ao stand do *${e.nome}* (${e.stand}).`;
  const msgSim = `Olá, Kaio! Quero simular o financiamento de um apartamento no *${e.nome}*. Minha renda familiar é de R$ ____ e tenho R$ ____ de FGTS/entrada.`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'Residence', name: e.nome, description: e.resumo,
    url: SITE + e.slug + '.html', image: SITE + e.pasta + 'fachada.jpg',
    address: { '@type': 'PostalAddress', streetAddress: e.endereco.split(' · ')[0], addressLocality: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' },
  };
  return head({
    title: `${e.nome} | ${e.seo} | Kaio Corretor`,
    desc: e.resumo, url: e.slug + '.html', img: e.pasta + 'fachada.jpg', imgAlt: `Fachada do ${e.nome}`,
    extra: `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  }) + `<main>
<section class="emp-hero">
  <img class="emp-hero__bg" src="${e.pasta}fachada.jpg" alt="" fetchpriority="high" onerror="this.remove()">
  <div class="wrap emp-hero__in">
    <p class="crumb"><a href="index.html">Início</a> / <a href="lancamentos.html">Lançamentos</a> / ${esc(e.nome)}</p>
    <div class="emp-hero__tags"><span class="emp-tag emp-tag--gold">${esc(e.selo)}</span>${e.selos.map(s => `<span class="emp-tag">${esc(s)}</span>`).join('')}</div>
    <h1>${esc(e.nome)}</h1>
    <p class="emp-hero__lead">${e.chamada}</p>
    <p class="det__addr"><i class="ti ti-map-pin"></i> ${esc(e.endereco)}</p>
    <div class="hero__cta">
      <a class="btn btn--gold" href="${wa(msg)}" target="_blank" rel="noopener"><i class="ti ti-brand-whatsapp"></i> Quero valores e condições</a>
      <a class="btn btn--ghost" href="#plantas"><i class="ti ti-layout-2"></i> Ver plantas</a>
    </div>
  </div>
</section>

<section class="emp-nums">
  <div class="wrap emp-nums__in">
    ${e.numeros.map(n => `<div><i class="ti ${n[0]}"></i><strong>${esc(n[1])}</strong><span>${esc(n[2])}</span></div>`).join('\n    ')}
  </div>
</section>

<section class="sec">
  <div class="wrap emp-sobre">
    <div class="reveal">
      <p class="eyebrow">O empreendimento</p>
      <h2>${esc(e.nome)}</h2>
      ${e.sobre.map(p => `<p class="muted">${esc(p)}</p>`).join('\n      ')}
      <p class="emp-parc"><i class="ti ti-building-community"></i> ${esc(e.parceria)}</p>
    </div>
    <div class="emp-ficha reveal">
      <h3><i class="ti ti-file-description"></i> Ficha técnica</h3>
      <dl>${e.ficha.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>

<section class="sec sec--cream" id="fotos">
  <div class="wrap">
    <div class="sec__head reveal"><p class="eyebrow">Perspectivas</p><h2>Conheça os <span>espaços</span></h2><p>Toque em uma imagem para ampliar.</p></div>
    <div class="emp-gal" data-lb="fotos">
      ${e.fotos.map(f => `<figure class="emp-gal__it"><button type="button" class="emp-gal__btn" data-src="${e.pasta}${f[0]}.jpg" data-cap="${esc(f[1])}"><img src="${e.pasta}${f[0]}.jpg" alt="${esc(f[1])} do ${esc(e.nome)}" loading="lazy" onerror="this.closest('figure').remove()"></button><figcaption>${esc(f[1])}</figcaption></figure>`).join('\n      ')}
    </div>
    <p class="emp-mini">Imagens meramente ilustrativas.</p>
  </div>
</section>

<section class="sec" id="plantas">
  <div class="wrap">
    <div class="sec__head reveal"><p class="eyebrow">Plantas</p><h2>Escolha a planta <span>ideal para você</span></h2></div>
    <div class="emp-plantas" data-lb="plantas">
      ${e.plantas.map(p => `<article class="emp-planta reveal">
        <button type="button" class="emp-planta__img emp-gal__btn" data-src="${e.pasta}${p[0]}.jpg" data-cap="${esc(p[1] + ' · ' + p[2])}"><img src="${e.pasta}${p[0]}.jpg" alt="Planta ${esc(p[1])} de ${esc(p[2])}" loading="lazy" onerror="this.parentNode.classList.add('is-empty');this.remove()"><span class="emp-planta__ph"><i class="ti ti-layout-2"></i></span></button>
        <div class="emp-planta__body">
          <p class="emp-planta__m2">${esc(p[2])}</p>
          <h3>${esc(p[1])}</h3>
          <p class="emp-mini">${esc(p[3])}</p>
          <a class="btn btn--line btn--sm" href="${wa(`Olá, Kaio! Gostei da planta *${p[1]}* (${p[2]}) do *${e.nome}*. Quero saber valores e unidades disponíveis.`)}" target="_blank" rel="noopener"><i class="ti ti-brand-whatsapp"></i> Quero esta planta</a>
        </div>
      </article>`).join('\n      ')}
    </div>
    <p class="emp-mini">Plantas ilustrativas, sem escala. Mobiliário e decoração são sugestões e não fazem parte do contrato.${e.notas ? ' ' + esc(e.notas) : ''}</p>
  </div>
</section>

<section class="sec sec--dark">
  <div class="wrap emp-2col">
    <div class="reveal">
      <p class="eyebrow">Lazer completo</p>
      <h2>Tudo isso <span>sem sair de casa</span></h2>
      <ul class="emp-lazer">${e.lazer.map(l => `<li><i class="ti ti-check"></i>${esc(l)}</li>`).join('')}</ul>
    </div>
    <div class="reveal">
      <p class="eyebrow">Diferenciais</p>
      <h2>Pensado para <span>o dia a dia</span></h2>
      <ul class="emp-dif">${e.diferenciais.map(d => `<li><i class="ti ti-sparkles"></i>${esc(d)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="sec" id="localizacao">
  <div class="wrap emp-2col">
    <div class="reveal">
      <p class="eyebrow">Localização</p>
      <h2>Perto de <span>tudo o que importa</span></h2>
      <ul class="emp-perto">${e.perto.map(p => `<li><i class="ti ${p[0]}"></i><span>${esc(p[1])}</span><strong>${esc(p[2])}</strong></li>`).join('')}</ul>
      <p class="emp-mini">${esc(e.pertoNota)}</p>
      <p class="emp-stand"><i class="ti ti-building-store"></i> <span><strong>Stand de vendas:</strong> ${esc(e.stand)}</span></p>
      <a class="btn btn--line btn--sm" href="${wa(msgVisita)}" target="_blank" rel="noopener"><i class="ti ti-calendar-event"></i> Agendar visita ao stand</a>
    </div>
    <div class="reveal">
      <div class="det__map"><button type="button" class="det__mapbtn" data-map="${esc(e.mapa)}"><i class="ti ti-map-2"></i><strong>Ver no mapa</strong><span>O mapa do Google só carrega quando você clica.</span></button></div>
      ${e.video ? `<div class="emp-video"><button type="button" class="emp-video__btn" data-yt="${e.video}" style="background-image:url('https://i.ytimg.com/vi/${e.video}/hqdefault.jpg')"><span><i class="ti ti-player-play-filled"></i></span><em>Assistir ao vídeo do empreendimento</em></button></div>` : ''}
    </div>
  </div>
</section>

<section class="sec sec--cream">
  <div class="wrap emp-2col">
    <div class="reveal">
      <p class="eyebrow">Dúvidas frequentes</p>
      <h2>Perguntas <span>frequentes</span></h2>
      <div class="emp-faq">${e.faq.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div>
    </div>
    <div class="emp-cta reveal">
      <i class="ti ti-calculator emp-cta__ic"></i>
      <h3>Quanto fica a parcela?</h3>
      <p>Faço a simulação com a sua renda, o seu FGTS e as condições atuais da incorporadora, sem compromisso.</p>
      <a class="btn btn--gold" href="${wa(msgSim)}" target="_blank" rel="noopener"><i class="ti ti-brand-whatsapp"></i> Simular minha parcela</a>
      <a class="btn btn--line" href="${wa(msg)}" target="_blank" rel="noopener"><i class="ti ti-file-text"></i> Receber tabela de preços</a>
      <div class="det__agent"><img src="kaio.png" alt="Kaio, corretor de imóveis"><div><strong>Kaio Gabriel</strong><span>Corretor · CRECI-SP 331073-F</span></div></div>
    </div>
  </div>
</section>

<section class="emp-legal">
  <div class="wrap"><details><summary>Informações legais do empreendimento</summary><p>${esc(e.legal)}</p></details></div>
</section>
</main>

` + tail;
}

// ---------- central de lançamentos ----------
function central() {
  return head({
    title: 'Lançamentos | Kaio Corretor de Imóveis',
    desc: 'Lançamentos da Riva Incorporadora (Grupo Direcional): Estilo Lapa e Pátio Central Galeria. Plantas, lazer, localização e condições com FGTS.',
    url: 'lancamentos.html', img: EMP[0].pasta + 'fachada.jpg', imgAlt: 'Lançamentos de apartamentos na planta',
  }) + `<main>
<section class="phero">
  <div class="wrap">
    <p class="crumb"><a href="index.html">Início</a> / Lançamentos</p>
    <h1>Apartamentos <span>na planta</span></h1>
    <p>Apartamentos novos da Riva Incorporadora, do Grupo Direcional, com condições facilitadas e uso do FGTS. Eu te acompanho da escolha da planta até a entrega das chaves.</p>
    <a class="btn btn--gold" href="${wa('Olá, Kaio! Quero saber mais sobre os lançamentos que você atende.')}" target="_blank" rel="noopener"><i class="ti ti-brand-whatsapp"></i> Falar sobre lançamentos</a>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="lanc-grid">
      ${EMP.map(cartao).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec sec--cream">
  <div class="wrap">
    <div class="sec__head reveal"><p class="eyebrow">Por que comprar na planta</p><h2>Vantagens de <span>comprar na planta</span></h2></div>
    <div class="g3">
      <article class="card reveal"><i class="ti ti-coin card__ic"></i><h3>Entrada parcelada</h3><p>A entrada é dividida ao longo da obra, e o FGTS pode ajudar a reduzir o valor.</p></article>
      <article class="card reveal"><i class="ti ti-trending-up card__ic"></i><h3>Valorização</h3><p>Quem compra no lançamento costuma pagar menos do que vai valer o imóvel pronto.</p></article>
      <article class="card reveal"><i class="ti ti-key card__ic"></i><h3>Imóvel novo</h3><p>Apartamento sem reforma, com lazer completo e as melhores unidades para escolher.</p></article>
    </div>
  </div>
</section>
</main>

` + tail;
}

for (const e of EMP) fs.writeFileSync(path.join(ROOT, e.slug + '.html'), pagina(e));
fs.writeFileSync(path.join(ROOT, 'lancamentos.html'), central());

// bloco da home (entre os marcadores)
const idx = path.join(ROOT, 'index.html');
let home = fs.readFileSync(idx, 'utf8');
const bloco = `<!-- LANCAMENTOS:INICIO -->
<section class="sec sec--tight-b" id="lancamentos">
  <div class="wrap">
    <a class="lanc-home reveal" href="lancamentos.html">
      <div class="lanc-home__imgs">${EMP.map(e => `<img src="${e.pasta}fachada.jpg" alt="" loading="lazy" onerror="this.remove()">`).join('')}</div>
      <div class="lanc-home__body">
        <p class="eyebrow">Novos empreendimentos</p>
        <h2>Lançamentos</h2>
        <p>Apartamentos na planta da Riva Incorporadora (Grupo Direcional), com entrada facilitada e uso do FGTS.</p>
        <span class="btn btn--gold">Ver lançamentos <i class="ti ti-arrow-right"></i></span>
      </div>
    </a>
  </div>
</section>
<!-- LANCAMENTOS:FIM -->`;
if (home.includes('<!-- LANCAMENTOS:INICIO -->')) {
  home = home.replace(/<!-- LANCAMENTOS:INICIO -->[\s\S]*?<!-- LANCAMENTOS:FIM -->/, bloco);
  fs.writeFileSync(idx, home);
  console.log('home atualizada');
} else console.log('AVISO: marcador LANCAMENTOS não encontrado na home');
console.log('ok:', EMP.map(e => e.slug + '.html').join(', '), '+ lancamentos.html');
