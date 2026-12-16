const reviews = [
  [
    "Comprei minha scooter X13 na Hunters Motos e estou super satisfeita! Precisei fazer a troca de uma peça e fui muito bem atendida: foram super solícitos, rápidos e cumpriram tudo dentro do prazo.",
    "Ana Beatriz Barbosa",
    "Scooter X13"
  ],
  [
    "O pós-venda é maravilhoso, e sempre que preciso de ajuda, a Letícia está sempre à disposição para me atender. Atendimento excelente do início ao fim! Super indico!",
    "Micaelle Barboza",
    "Scooter Tank G11"
  ],
  [
    "Nunca vi uma loja com atendentes TÃO prestativos e&nbsp;atenciosos.",
    "Cliente no Google",
    "Avaliação em destaque"
  ]
]
const faq = [
  [
    "Toda elétrica pode ser usada sem CNH?",
    "Não. Isso depende da categoria e das características do veículo. Nos modelos em que o catálogo informa dispensa, confirme com a equipe as condições aplicáveis."
  ],
  [
    "Qual autonomia eu preciso?",
    "Depende de quanto você roda por dia. Se a sua rotina é curta, talvez você não precise pagar pelo maior número do catálogo."
  ],
  [
    "Posso pegar chuva?",
    "A resistência varia conforme o modelo. Confira a especificação da opção escolhida."
  ],
  [
    "Quanto demora para carregar?",
    "Varia conforme bateria e modelo. Consulte a equipe para saber o tempo de recarga do modelo que você escolher."
  ],
  [
    "Tem garantia?",
    "Sim. Consulte a cobertura e as condições vigentes antes da compra."
  ],
  [
    "Posso testar antes?",
    "Sim. O test drive pode ser agendado na loja da Barra da Tijuca."
  ],
  [
    "Dá para parcelar?",
    "Sim. A equipe informa as condições disponíveis para o modelo escolhido."
  ]
]
const icons = {
  "idcard": "<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"8.5\" cy=\"11\" r=\"2\"/><path d=\"M5.5 16.5c.6-1.6 1.7-2.5 3-2.5s2.4.9 3 2.5M14 10h4M14 14h4\"/></svg>",
  "key": "<svg viewBox=\"0 0 24 24\"><circle cx=\"8\" cy=\"14\" r=\"4\"/><path d=\"m11 11 9-9M15 7l2 2M18 4l2 2\"/></svg>",
  "pin": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/></svg>",
  "grid": "<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"13\" y=\"3\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"8\" rx=\"2\"/></svg>",
  "card": "<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 10h18M7 15h4\"/></svg>",
  "headset": "<svg viewBox=\"0 0 24 24\"><path d=\"M4 13v-2a8 8 0 0 1 16 0v2\"/><path d=\"M6 18H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1v6Zm12 0h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-1v6ZM18 18c0 2-2 3-4 3h-2\"/></svg>"
}
const url = "https://www.google.com/maps/place/Hunters+Motos+%7C+Scooters+El%C3%A9tricas/@-23.0007255,-43.352311,17z/data=!4m8!3m7!1s0x9bdb300a2e25f7:0x329c6f6d2099edd9!8m2!3d-23.0007255!4d-43.352311!9m1!1b1!16s%2Fg%2F11p9ycds_r?hl=pt-BR"
const mapurl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.3804628356756!2d-43.356809285433156!3d-23.000577884961708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9bdac9eb0ab1e5%3A0x9dc4954e50f81941!2sAv.%20das%20Am%C3%A9ricas%2C%203939%20-%20Barra%20da%20Tijuca%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2022631-003!5e0!3m2!1spt-BR!2sbr!4v1698156497630!5m2!1spt-BR!2sbr"

const benefits = [
  ['key','Test drive','Experimente a scooter antes de comprar e veja se a altura do banco e a posição de dirigir são confortáveis para você.'],
  ['pin','Loja na Barra da Tijuca','Veja os modelos de perto e tire suas dúvidas com a equipe na Av. das Américas.'],
  ['grid','Escolha pelo seu trajeto','Compare a autonomia, a capacidade de carga e o espaço para levar seus pertences na X13, na Fyron e na Tank.'],
  ['idcard','Documentação','Confirme com a equipe as condições de habilitação e emplacamento para o modelo escolhido.'],
  ['card','Parcelamento e garantia','Consulte as opções de pagamento e a cobertura da garantia para a sua scooter.'],
  ['headset','Suporte após a compra','Fale com a equipe da loja quando precisar de orientação sobre sua scooter.']
]
const heading = (label,title) => `<span class="tag">${label}</span><h2>${title}</h2>`
const schedule = '<a class="btn" href="#agendar">Agendar meu test drive</a>'

export const sections = `
<section class="info night" id="por-que"><div class="wrap">
  ${heading('Por que a Hunters?', 'Da escolha ao pós-venda')}
  <div class="tiles">${benefits.map(([icon,title,description])=>`
    <div class="feature"><span aria-hidden="true">${icons[icon]}</span>
      <h3>${title}</h3><p>${description}</p>
    </div>`).join('')}</div>
  ${schedule}
</div></section>
<section class="info wrap split" id="economia">
  <div>${heading('Sua rotina','Quanto você gasta com transporte?')}
    <p>Uma ida e volta de R$ 40 em 22 dias úteis soma R$ 880 por mês. Inclua também as viagens para a academia, o mercado ou a faculdade.</p>
    <p>Use o resultado para comparar seus gastos de hoje com o preço da scooter, a recarga e a manutenção.</p>
  </div>
  <div class="calculator">
    <label>Gasto diário (R$)<input id="daily" type="number" inputmode="decimal" min="0" step="0.01" value="40"></label>
    <label>Dias por mês<input id="days" type="number" inputmode="numeric" min="1" max="31" value="22"></label>
    <div>Gasto mensal com transporte<output for="daily days" id="monthly">R$ 880,00</output></div>
  </div>
</section>
<section class="info light" id="avaliacoes"><div class="wrap">
  ${heading('Depoimentos','Quem escolheu a Hunters')}
  <div class="tiles">${reviews.map(([quote,name,model])=>`
    <figure><span role="img" aria-label="5 de 5 estrelas">★★★★★</span>
    <blockquote>“${quote}”</blockquote><figcaption><strong>${name}</strong>${model}</figcaption></figure>`).join('')}
  </div>
  <a class="external" href="${url}" target="_blank" rel="noopener">Ver avaliações no Google ↗</a>
</div></section>
<section class="info wrap" id="duvidas">
  ${heading('FAQ','Dúvidas frequentes')}
  <div class="questions">${faq.map(([question,answer])=>`<details name="faq"><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div>
</section>`

export const locationPanel = `
<section class="info wrap split" id="contato">
  <div>${heading('Barra da Tijuca · RJ','Visite a Hunters')}
    <p>Av. das Américas, 3939, Bloco 1, Loja E<br>Barra da Tijuca, Rio de Janeiro, RJ<br>CEP 22631-003</p>
    <p><strong>Horário de atendimento</strong><br>Segunda a sexta, das 10h às 18h<br>Sábado, das 10h às 16h<br>Domingo fechado</p>
    <p><a href="https://wa.me/5521983868547">+55 21 98386-8547</a> · <a href="https://www.instagram.com/huntersmotos/" target="_blank" rel="noopener">@huntersmotos</a></p>
    <a class="btn" href="https://www.google.com/maps/dir/?api=1&amp;destination=-23.0007255,-43.352311" target="_blank" rel="noopener">Como chegar ↗</a>
  </div>
  <iframe title="Mapa da Hunters Motos na Barra da Tijuca" src="${mapurl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
</section>`
