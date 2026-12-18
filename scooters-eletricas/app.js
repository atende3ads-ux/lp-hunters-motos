const selects = document.querySelectorAll('[data-lead-form] select')

function choose(model) {
  for (const select of selects) {
    select.value = model
    select.setCustomValidity('')
  }
}

function fromLink() {
  const link = document.getElementById(location.hash.slice(1))?.querySelector(':scope > .body > .btn[data-model]')
  if (link) choose(link.dataset.model)
}

fromLink()
window.addEventListener('hashchange', fromLink)
for (const link of document.querySelectorAll('[data-model]')) {
  link.addEventListener('click', () => choose(link.dataset.model))
}

function maskPhone(field) {
  const digits = field.value.replace(/\D/g, '')
  const before = field.value.slice(0, field.selectionStart).replace(/\D/g, '').length
  // Preserve números longos para que a validação não aceite um número truncado.
  if (digits.length > 13) return
  const prefix = digits.length > 11 ? '+' + digits.slice(0, 2) + ' ' : ''
  const local = prefix ? digits.slice(2) : digits
  const split = local.length === 11 ? 7 : 6
  let value = local ? '(' + local.slice(0, 2) : ''
  if (local.length > 2) value += ') ' + local.slice(2, split)
  if (local.length > split) value += '-' + local.slice(split)
  field.value = prefix + value
  let cursor = 0
  for (let n = 0; n < before && cursor < field.value.length; cursor++) {
    if (/\d/.test(field.value[cursor])) n++
  }
  field.setSelectionRange(cursor, cursor)
}

function track(event, data) {
  window.dataLayer = window.dataLayer || []
  const tag = window.gtag || function () { window.dataLayer.push(arguments) }
  tag('event', event, data)
}

for (const form of document.querySelectorAll('[data-lead-form]')) {
  const {nome, whatsapp, modelo} = form.elements
  // Valide também os valores preenchidos automaticamente pelo navegador.
  function validate() {
    nome.setCustomValidity(nome.value.trim() ? '' : 'Informe seu nome.')
    const digits = whatsapp.value.replace(/\D/g, '')
    whatsapp.setCustomValidity(/^\d{10,13}$/.test(digits) ? '' : 'Informe o WhatsApp com DDD, de 10 a 13 dígitos.')
    modelo.setCustomValidity(modelo.value ? '' : 'Selecione um modelo.')
  }

  form.noValidate = true
  whatsapp.addEventListener('input', () => maskPhone(whatsapp))
  modelo.addEventListener('change', () => choose(modelo.value))
  form.addEventListener('input', validate)
  form.addEventListener('change', ({target: field}) => {
    validate()
    if (!field.name || !field.validity.valid) return
    const data = {
      form_id: form.id,
      field_name: field.name,
      field_type: field.tagName.toLowerCase()
    }
    if (field === modelo) data.model_interest = modelo.value
    track('lead_form_field_completed', data)
  })

  form.addEventListener('submit', async event => {
    event.preventDefault()
    validate()
    if (!form.reportValidity()) return
    const button = form.querySelector('button[type="submit"]')
    const status = form.querySelector('.form-status')
    const requestId = form.elements.request_id
    if (!requestId.value) requestId.value = crypto.randomUUID()
    button.disabled = true
    status.textContent = 'Enviando seu pedido...'
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: new FormData(form),
        headers: {'Accept': 'application/json'}, credentials: 'same-origin'
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || !result?.ok) throw new Error('Falha no envio')
      status.textContent = 'Pedido recebido. A equipe entrará em contato pelo WhatsApp informado.'
      track('generate_lead', {form_id: form.id, contact_method: 'email', model_interest: modelo.value})
      form.reset()
    } catch {
      status.textContent = 'Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.'
    } finally {
      button.disabled = false
    }
  })
}

const daily = document.querySelector('#daily')
const days = document.querySelector('#days')
const monthly = document.querySelector('#monthly')
const reais = new Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL'})
function updateCost() {
  if (!daily.value || !daily.validity.valid || !Number.isFinite(daily.valueAsNumber * 31)) {
    monthly.value = 'Informe um valor diário válido.'
  } else if (!days.value || !days.validity.valid) {
    monthly.value = 'Informe de 1 a 31 dias.'
  } else {
    monthly.value = reais.format(daily.valueAsNumber * days.valueAsNumber)
  }
}
for (const input of [daily, days]) input.addEventListener('input', updateCost)
updateCost()
