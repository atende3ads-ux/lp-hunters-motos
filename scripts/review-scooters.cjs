// Execute a partir da raiz com a prévia local em http://127.0.0.1:4180/.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const url = 'http://127.0.0.1:4180/scooters-eletricas/'
const output = process.argv[2]
const csp = fs.readFileSync('.htaccess', 'utf8').match(/Content-Security-Policy "([^"]+)"/)[1]
const spark = 'https://spar.3ads.com.br/l/atendimento-hunters-43r8'

async function review(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: width <= 390 ? 844 : 900 },
    isMobile: width <= 390, locale: 'pt-BR'
  })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
  await page.route(url, async route => {
    const response = await route.fetch()
    await route.fulfill({ response, headers: {...response.headers(), 'content-security-policy': csp} })
  })
  // Não envie eventos de teste nem abra canais de atendimento.
  await page.route(/^https:\/\/(www\.googletagmanager\.com|www\.clarity\.ms)\//,
    route => route.fulfill({ contentType: 'application/javascript', body: '' }))
  await page.addInitScript(() => {
    window.opened = []
    window.open = href => window.opened.push(href)
  })
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await page.keyboard.press('Tab')
  assert(await page.locator('header a:focus-visible').count())
  await page.locator('article').first().hover()
  for (const image of await page.locator('img[loading=lazy]').all()) await image.scrollIntoViewIfNeeded()
  await page.locator('#contato iframe').scrollIntoViewIfNeeded()
  await page.evaluate(() => Promise.all(Array.from(document.images, img => img.decode())))
  await page.mouse.move(0, 0)
  await page.locator('header a').first().blur()
  await page.evaluate(() => scrollTo(0, 0))
  if (output && [1440, 390].includes(width)) {
    fs.mkdirSync(output, {recursive:true})
    for (const fullPage of [false,true]) {
      const file = width + (fullPage ? '-inteira.png' : '-topo.png')
      await page.screenshot({ path: path.join(output,file), fullPage, animations:'disabled' })
    }
  }
  await page.emulateMedia({reducedMotion:'reduce'})
  assert.equal(await page.locator('button').first().evaluate(el => getComputedStyle(el).transitionDuration),'0s')
  const checkModel = async model => assert.deepEqual(
    await page.locator('select').evaluateAll(list => list.map(el => el.value)), [model,model])
  for (const id of ['x13','fyron','tank']) {
    await page.goto(url+'#'+id)
    await page.reload()
    await checkModel(id.toUpperCase())
    await page.locator('select').first().selectOption('')
    await page.locator('header a[href="#'+id+'"]').click()
    await checkModel(id.toUpperCase())
    const card = page.locator('#'+id)
    await card.locator('summary').click()
    assert(await card.locator('details ul').isVisible())
    await card.locator('summary').click()
    await card.locator('.btn').click()
    assert.equal(page.url(),url+'#agendar')
    await checkModel(id.toUpperCase())
  }
  for (const link of await page.locator('#por-que a,footer a').all()) {
    await link.click()
    assert.equal(page.url(),url+await link.getAttribute('href'))
  }
  for (const item of await page.locator('.questions summary').all()) {
    await item.click()
    assert.equal(await page.locator('.questions details[open]').count(),1)
  }
  for (const link of await page.locator('[data-whatsapp]').all()) {
    assert.equal(await link.getAttribute('href'),spark)
  }
  assert.match(await page.locator('#monthly').innerText(),/880,00/)
  for (const [id,value] of [['days','32'],['days','0'],['days',''],['daily','0'],['daily','-1']]) {
    await page.fill('#'+id,value)
    assert.match(await page.locator('#monthly').innerText(),/Informe/)
    await page.fill('#'+id,id==='days'?'22':'40')
  }
  for (const form of await page.locator('form').all()) {
    const phone = form.locator('[name=whatsapp]')
    const name = form.locator('[name=nome]')
    const submit = form.locator('button')
    await name.fill('   ')
    await phone.fill('21900000000')
    assert.equal(await phone.inputValue(),'(21) 90000-0000')
    await submit.click()
    await name.fill('TestePrivado')
    for (const value of ['123456789','12345678901234']) {
      await phone.fill(value)
      await submit.click()
    }
    await phone.fill('5521900000000')
    await form.locator('select').selectOption('')
    await submit.click()
    assert.deepEqual(await page.evaluate(() => window.opened),[])
    await form.locator('select').selectOption('FYRON')
    await checkModel('FYRON')
    await submit.click()
    assert.deepEqual(await page.evaluate(() => window.opened.splice(0)),[spark])
    const events = await page.evaluate(() => window.dataLayer.filter(e => e[0]==='event'))
    assert.doesNotMatch(JSON.stringify(events),/TestePrivado|90000/)
    const id = await form.getAttribute('id')
    const own = events.filter(e => e[2].form_id===id)
    assert.deepEqual(own.slice(-2).map(e => e[1]),['lead_whatsapp_click','generate_lead'])
    for (const field of ['nome','whatsapp','modelo']) {
      assert(own.some(e => e[1]==='lead_form_field_completed' && e[2].field_name===field))
    }
  }
  assert.deepEqual(errors,[])
  await page.close()
  console.log(width,'OK')
}

async function main() {
  const browser = await chromium.launch({executablePath:'/usr/bin/google-chrome'})
  try {
    for (const width of [1440,390,360,768,1024]) await review(browser,width)
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
