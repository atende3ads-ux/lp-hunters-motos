import {sections,locationPanel,contactUrl} from './sections.mjs'
const logo = (lazy=false) => `<img${lazy ? ' loading="lazy"' : ''} width="97" height="58" src="../assets/images/logo-hunters-194.webp" alt="Hunters Motos">`
const cta='Agendar meu test drive'
function form(models,id){
  return `<form id="${id}" data-lead-form method="post" action="lead.php">
    <label>Nome<input name="nome" required autocomplete="given-name" placeholder="Seu nome" pattern=".*\\S.*"></label>
    <label>WhatsApp<input name="whatsapp" required type="tel" autocomplete="tel" placeholder="(21) 90000-0000" pattern="(?:[^0-9]*[0-9]){10,13}"></label>
    <label>Modelo<select name="modelo" required><option value="">Selecione</option>${models.map(m=>`<option>${m.name}</option>`).join('')}</select></label>
    <button type="submit">Solicitar test drive</button>
    <p class="privacy-note">Ao enviar, você autoriza o contato sobre o test drive. Seus dados ficam em backup privado por até 90 dias. <a href="https://huntersmotos.com.br/politica-de-privacidade/" target="_blank" rel="noopener">Política de Privacidade</a>.</p>
    <input type="hidden" name="request_id" value=""><input class="trap" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>`
}
function card({id,name,price,specs}){
  const rows=specs.map(s=>`<li><span><strong>${s.split(':')[0]}:</strong>${s.slice(s.indexOf(':')+1)}</span></li>`)
  return `<article id="${id}">
    <img class="photo" width="900" height="675" loading="lazy" decoding="async" src="rio/${id}.webp" alt="Scooter elétrica ${name}">
    <div class="body">
      <h3><span>${name} -</span> <b>${price.split(' a vista')[0]}</b> <small>a vista no dinheiro ou Pix</small></h3>
      <ul>${rows.slice(0,3).join('')}</ul>
      <details><summary>Ficha técnica completa</summary><ul>${rows.slice(3).join('')}</ul></details>
      <a class="btn" href="#agendar" data-model="${name}">${cta}</a>
    </div>
  </article>`
}
const pageUrl = 'https://produto.huntersmotos.com.br/scooters-eletricas/'
const shareTitle = 'Scooters elétricas na Barra da Tijuca | Hunters Motos'
const description = 'Compare a X13, a Fyron e a Tank e agende seu test drive na Av. das Américas, no Rio de Janeiro.'
const imageAlt = 'Scooter X13 da Hunters Motos na orla do Rio de Janeiro, com o Pão de Açúcar ao fundo.'
export function page(title,subtitle,models,{gtm, clarity, noscript, site, store, production}){
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [site, store, {
      '@type': 'CollectionPage', url: pageUrl, name: title, description,
      isPartOf: {'@id': site['@id']}, about: {'@id': store['@id']},
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: models.map(({id,name,price},i) => ({
          '@type': 'ListItem', position: i+1,
          item: {
            '@type': 'Product', name: `Scooter elétrica ${name}`,
            url: pageUrl+'#'+id, image: pageUrl+'rio/'+id+'.webp',
            offers: {
              '@type': 'Offer', priceCurrency: 'BRL', seller: {'@id': store['@id']},
              price: price.split(' ')[1].replaceAll('.','').replace(',','.')
            }
          }
        }))
      }
    }]
  }
  return `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${gtm}
<title>${shareTitle}</title>
<meta name="robots" content="${production ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex,nofollow'}">
<meta name="theme-color" content="#111111">
<meta name="author" content="Hunters Motos">
<meta name="geo.region" content="BR-RJ">
<meta name="geo.placename" content="Barra da Tijuca, Rio de Janeiro">
<link rel="canonical" href="${pageUrl}">
<link rel="alternate" hreflang="pt-BR" href="${pageUrl}">
<link rel="icon" href="../assets/images/logo-hunters.png" sizes="388x230">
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
<link rel="preload" as="image" href="rio/hero.webp" fetchpriority="high">
<link rel="preload" as="font" type="font/woff2" href="../assets/fonts/Figtree-Variable.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="azonix.woff2" crossorigin>
<link rel="stylesheet" href="v2.css?v=9">
${clarity}
<script type="application/ld+json">
${JSON.stringify(structuredData,null,2)}
</script>
<script defer src="app.js?v=4"></script></head>
<body>
  ${noscript}
<main>
<section class="cover">
  <div class="wrap">
    <header>${logo()}<nav>${models.map(m=>`<a href="#${m.id}" data-model="${m.name}">${m.name}</a>`).join('')}</nav></header>
    <div class="intro"><h1>${title.replace('Scooters Elétricas','<em>Scooters El<span class="acute-e">é</span>tricas</em>').replace('Modelos Sem CNH','<span>Modelos Sem CNH</span>')}</h1><p>${subtitle}</p></div>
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
  ${form(models,'lead_email_agendar')}
</div></section>
${locationPanel}
</main><footer><div class="wrap">${logo(true)}<nav aria-label="Atalhos"><a href="#avaliacoes">Depoimentos</a><a href="#duvidas">FAQ</a><a href="#contato">Localização</a></nav><a href="#agendar">Agendar meu test drive ↑</a></div></footer>
<a class="floating-whatsapp" href="${contactUrl}" data-whatsapp target="_blank" rel="noopener" aria-label="Falar no WhatsApp"><img src="../assets/images/icon-whatsapp.svg" width="27" height="27" alt=""></a>
</body></html>`
}
