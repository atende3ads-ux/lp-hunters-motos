import {sections,locationPanel} from './sections.mjs'
const logo='<img width="97" height="58" src="../assets/images/logo-hunters-194.webp" alt="Hunters Motos">'
const cta='Agendar meu test drive'
function form(models){
  return `<form>
    <label>Nome<input required autocomplete="given-name" placeholder="Seu nome" pattern=".*\\S.*"></label>
    <label>WhatsApp<input required type="tel" autocomplete="tel" placeholder="(21) 90000-0000" maxlength="20" pattern="(?:[^0-9]*[0-9]){10,13}"></label>
    <label>Modelo<select required><option value="">Selecione</option>${models.map(m=>`<option>${m.name}</option>`).join('')}</select></label>
    <button><img src="../assets/images/icon-whatsapp.svg" alt="" width="21" height="21">${cta}</button>
  </form>`
}
function card({id,name,price,specs}){
  const rows=specs.map(s=>`<li><span><strong>${s.split(':')[0]}:</strong>${s.slice(s.indexOf(':')+1)}</span></li>`)
  return `<article id="${id}">
    <img class="photo" src="rio/${id}.webp" alt="Scooter elétrica ${name}">
    <div class="body">
      <h3><span>${name} -</span> <b>${price.split(' a vista')[0]}</b> <small>a vista no dinheiro ou Pix</small></h3>
      <ul>${rows.slice(0,3).join('')}</ul>
      <details><summary>Ficha técnica completa</summary><ul>${rows.slice(3).join('')}</ul></details>
      <a class="btn" href="#agendar" data-model="${name}">${cta}</a>
    </div>
  </article>`
}
const pageUrl = 'https://aprovacoes.3ads.com.br/lp-hunters-motos/scooters-eletricas/'
const shareTitle = 'Scooters elétricas na Barra da Tijuca | Hunters Motos'
const description = 'Compare a X13, a Fyron e a Tank e agende seu test drive na Av. das Américas, no Rio de Janeiro.'
const imageAlt = 'Scooter X13 da Hunters Motos na orla do Rio de Janeiro, com o Pão de Açúcar ao fundo.'
export function page(title,subtitle,models){
  return `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Scooters Elétricas | Hunters Motos</title>
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Hunters Motos">
<meta property="og:url" content="${pageUrl}">
<meta property="og:title" content="${shareTitle}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${pageUrl}hunters-scooters.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${imageAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${shareTitle}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${pageUrl}hunters-scooters.jpg">
<meta name="twitter:image:alt" content="${imageAlt}">
<link rel="preload" as="font" type="font/woff2" href="azonix.woff2" crossorigin>
<link rel="stylesheet" href="v2.css?v=6"><script defer src="app.js?v=2"></script></head>
<body><main>
<section class="cover">
  <div class="wrap">
    <header>${logo}<nav>${models.map(m=>`<a href="#${m.id}">${m.name}</a>`).join('')}</nav></header>
    <div class="intro"><h1>${title.replace('Scooters Elétricas','<em>Scooters Elétricas</em>').replace('Modelos Sem CNH','<span>Modelos Sem CNH</span>')}</h1><p>${subtitle}</p></div>
    ${form(models)}
  </div>
</section>
<section class="catalog wrap">
  <span class="tag">Scooters Elétricas</span><h2>Compare os modelos</h2>
  <div class="grid">${models.map(card).join('')}</div>
</section>
${sections}
<section id="agendar"><div class="wrap">
  <span class="tag">Test Drive na Loja</span><h2>Diga qual modelo chamou sua atenção</h2>
  <p>Na loja, você pode comparar a altura do banco, a posição de dirigir e a resposta de cada scooter antes de escolher.</p>
  ${form(models)}
</div></section>
${locationPanel}
</main><footer><div class="wrap">${logo}<nav aria-label="Atalhos"><a href="#avaliacoes">Depoimentos</a><a href="#duvidas">FAQ</a><a href="#contato">Localização</a></nav><a href="#agendar">Agendar meu test drive ↑</a></div></footer>
</body></html>`
}
