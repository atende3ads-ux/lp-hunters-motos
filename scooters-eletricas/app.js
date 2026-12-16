const selects = document.querySelectorAll('select')
function choose(model) {
  for (const select of selects) select.value = model
}
function fromLink() {
  const card = document.getElementById(location.hash.slice(1))
  if (card?.matches('article')) choose(card.querySelector('[data-model]').dataset.model)
}
fromLink()
window.addEventListener('hashchange', fromLink)
for (const link of document.querySelectorAll('[data-model]')) {
  link.onclick = () => choose(link.dataset.model)
}
for (const select of selects) select.onchange = () => choose(select.value)
for (const form of document.forms) {
  form.onsubmit = event => {
    event.preventDefault()
    const [name, phone, model] = form.elements
    const message = `Oi, Hunters! Vi os modelos no site e quero agendar um test drive. Pode me passar os horários?\n\nModelo: ${model.value}\nNome: ${name.value.trim()}\nWhatsApp: ${phone.value}`
    window.open('https://wa.me/5521983868547?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }
}

const daily = document.querySelector('#daily')
const days = document.querySelector('#days')
const monthly = document.querySelector('#monthly')
const reais = new Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL'})
function updateCost() {
  if (!daily.value || !daily.validity.valid) {
    monthly.value = 'Informe um valor diário válido.'
  } else if (!days.value || !days.validity.valid) {
    monthly.value = 'Informe de 1 a 31 dias.'
  } else {
    monthly.value = reais.format(daily.valueAsNumber * days.valueAsNumber)
  }
}
for (const input of [daily, days]) input.addEventListener('input', updateCost)
updateCost()
