# Landing page - Hunters Motos (protótipo)

Landing page de scooters e triciclo elétricos da Hunters Motos (Barra da Tijuca, RJ).
HTML, CSS e JavaScript puros, sem build no servidor. Diagramação baseada nas LPs da Scooter Goiânia; identidade visual da Hunters Motos.

## Desenvolvimento local

```bash
python3 -m http.server 4180
```

## Publicação

O cPanel usa `.cpanel.yml` para publicar a LP principal em
`/home2/hg3ads37/produto.huntersmotos.com.br/`: `index.html`, `.htaccess` (CSP e
cabeçalhos), `sitemap.xml`, `robots.txt`, `llms.txt`/`llm.txt`, o CSS/JS minificados,
a fonte e as imagens. O `.htaccess` concentra HTTPS, CSP, cabeçalhos de segurança,
compressão e cache.

## Modelos exibidos

A LP exibe somente X13, Fyron, Tank e Triciclo, com preço à vista no Pix ou dinheiro
informado pelo cliente em 2026-12-10. As fotos do Fyron vieram do link do Drive do
card do Flow; a foto da Tank vem da campanha anterior (arquivo mantido em
`assets/images/products/`). A página da Black Friday foi removida.

Ao editar os blocos inline JSON-LD, Microsoft Clarity ou Google Tracking de
`index.html`, atualize os hashes CSP antes do commit:

```bash
./scripts/update-csp-hash.sh
```

Ao alterar CSS ou JavaScript, gere novamente os arquivos servidos em produção:

```bash
npx --yes clean-css-cli -o assets/css/styles.min.css assets/css/styles.css
npx --yes terser assets/js/main.js --compress --mangle --comments false --output assets/js/main.min.js
```

Rastreamento ativo: GTM `GTM-PKMM67CF`, GA4 `G-K88YCW36CL`, Google Ads
`AW-16513189480` e Microsoft Clarity `ytlwefl3i7`. O webhook só deve ser ativado
depois de confirmar a origem HTTPS exata e o contrato CORS.

Todos os CTAs de contato usam o redirecionador rastreável
`https://spar.3ads.com.br/l/atendimento-hunters-43r8`. O formulário registra
`lead_form_field_completed` para cada campo preenchido e, ao abrir o canal de
atendimento, dispara `lead_whatsapp_click` e `generate_lead`. Os eventos
incluem somente o identificador do formulário, o campo, o canal e, quando
aplicável, o modelo de interesse; nome e telefone não são enviados ao tracking.

O script de CSP também preserva os hashes dos scripts inline emitidos pela versão
publicada do GTM. Ao publicar uma nova versão do container, valide novamente no
Tag Assistant e atualize os hashes listados em `scripts/update-csp-hash.sh` se
necessário.

## Scooters elétricas

[Protótipo](https://aprovacoes.3ads.com.br/lp-hunters-motos/scooters-eletricas/) com links diretos #x13, #fyron e #tank. A pasta é exclusiva do Pages e fica fora da publicação do cPanel.

Para gerar e conferir o HTML, execute `node scooters-eletricas/build.mjs` com a copy local em `copy/scooters-eletricas.txt`. O formulário abre uma conversa no WhatsApp sem persistência. Antes da campanha, validar a faixa de potência, a indicação de CNH e a integração de leads.
