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

A prévia em `/scooters-eletricas/` usa `noindex,nofollow`. Os links diretos
`#x13`, `#fyron` e `#tank` selecionam o modelo nos dois formulários.
O Spark recebe apenas a abertura do link, sem dados pessoais ou mensagem pronta.

Edite `scooters-eletricas/conteudo.txt` para alterar a abertura, as ofertas e as
fichas. O gerador também lê o GTM, Clarity e os dados da loja do HTML da raiz.
Para reconstruir a prévia e atualizar a CSP das duas páginas, rode na raiz:

```bash
node scooters-eletricas/build.mjs
sh scripts/update-csp-hash.sh
python3 -m http.server 4180 --bind 127.0.0.1
```

Com o servidor ativo, Chrome e Playwright disponíveis, rode em outro terminal
`node scripts/review-scooters.cjs /tmp/hunters-prints`. O teste aplica a CSP
da raiz, intercepta as tags externas e simula a abertura do Spark. Confira
visualmente os prints e valide as tags reais separadamente.

Após aprovação da prévia e confirmação da URL de produção, confira a constante
`pageUrl`, o sitemap e os destinos no `.cpanel.yml`. Gere o HTML indexável com
`node scooters-eletricas/build.mjs --production` e atualize a CSP novamente.
O cPanel copia apenas os arquivos de execução, fontes, fotos e banner da LP.
Depois da publicação, valide HTTPS, cache, CSP, mapa e eventos no Tag Assistant.

## Formulário da página Scooters Elétricas

A página `scooters-eletricas/` tem um único formulário no fim. `lead.php` valida o pedido, grava uma cópia privada em `/home2/hg3ads37/hunters-leads/` e envia por e-mail. A página só mostra sucesso quando a gravação e o transporte local de e-mail aceitam o envio. Falhas ficam registradas para recuperação e novo envio. O aviso do formulário informa retenção de 90 dias e aponta para a política pública da Hunters.

Depois do deploy, confirmar no cPanel a versão e o caminho do PHP, configurar o cron diário para executar `/home2/hg3ads37/hunters-leads-cleanup.php`, testar falha de gravação, falha de e-mail e entrega com dados fictícios em ambiente isolado. Confirmar a chegada na caixa de destino antes de ativar o formulário em produção. Revisar a política de privacidade da Hunters para mencionar o backup e o prazo de retenção.
