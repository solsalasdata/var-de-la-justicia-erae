import { expect, test } from '@playwright/test'

test('abre y cierra la definición inline con teclado', async ({ page }) => {
  await page.goto('/')
  const trigger = page.getByRole('button', { name: 'ERAE', exact: true })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const definition = page.getByRole('group', { name: 'ERAE', exact: true })
  await expect(definition.getByText(/propuesto en la monografía/)).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(definition.getByRole('button', { name: 'Cerrar definición' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(definition).toBeHidden()
  await expect(trigger).toBeFocused()
})

test.describe('glosario táctil', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

  test('abre un término con un toque y consulta el glosario desde el menú', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'ERAE', exact: true }).tap()
    await page.getByRole('button', { name: 'Cerrar definición' }).tap()
    await expect(page.getByRole('group', { name: 'ERAE', exact: true })).toBeHidden()
    await page.getByRole('button', { name: 'Abrir menú' }).tap()
    await page.getByRole('link', { name: 'Glosario' }).tap()
    await expect(page).toHaveURL(/#glosario$/)
    const term = page.locator('#glosario').getByText('Debido proceso', { exact: true })
    await term.tap()
    await expect(page.locator('#glosario').getByText(/Garantías que protegen la participación/)).toBeVisible()
  })
})

test.describe('menú en un móvil horizontal', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 844, height: 390 } })

  test('permite desplazarse hasta el último enlace del menú', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Abrir menú' }).tap()
    const credits = page.getByRole('link', { name: 'Créditos' })
    await page.getByRole('navigation').getByRole('list').evaluate((menu) => {
      menu.scrollTop = menu.scrollHeight
    })
    await expect(credits).toBeInViewport({ ratio: 1 })
    await credits.tap()
    await expect(page).toHaveURL(/#creditos$/)
  })
})

test('cambia entre versiones con la sección actual', async ({ page }) => {
  await page.goto('/#caso')
  await page.getByRole('link', { name: 'EN — English' }).click()
  await expect(page).toHaveURL(/\/en\/#caso$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { name: 'A statistic can become a prison cell' })).toBeInViewport()
  await expect(page.getByRole('heading', { name: 'What is behind the 0.89' })).toBeVisible()
  await page.getByRole('link', { name: 'ES — Español' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR')
  await expect(page.getByRole('heading', { name: 'Una estadística puede convertirse en una celda' })).toBeVisible()
})

test('cambia de idioma en la sección visible aunque el fragmento no haya cambiado', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#caso')
  await expect(page.getByRole('heading', { name: 'Una estadística puede convertirse en una celda' })).toBeInViewport()
  await page.locator('#erae').evaluate((section) => section.scrollIntoView())
  await expect(page).toHaveURL(/#caso$/)

  const switcher = page.getByRole('link', { name: 'EN — English' })
  await expect(switcher).toHaveAttribute('href', '/en/#erae')
  await switcher.press('Enter')
  await expect(page).toHaveURL(/\/en\/#erae$/)
  await expect(page.getByRole('heading', { name: /Effective Algorithmic Reviewability Standard/ })).toBeInViewport()
})

test('mantém a seção em português e traduz o glossário', async ({ page }) => {
  await page.goto('/#caso')
  await expect(page.locator('#caso h2')).toBeInViewport()
  await page.getByRole('link', { name: 'PT — Português' }).click()
  await expect(page).toHaveURL(/\/pt\/#caso$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.getByRole('heading', { name: 'Uma estatística pode virar uma cela' })).toBeInViewport()
  await page.getByRole('button', { name: 'ERAE', exact: true }).click()
  await expect(page.getByRole('group', { name: 'ERAE', exact: true }).getByText(/proposto na monografia/)).toBeVisible()
})

test('traduce los textos de la monografía sin renombrar las fuentes jurídicas', async ({ page }) => {
  await page.goto('/en/')
  const proposal = page.locator('#erae blockquote')
  await expect(proposal.getByText('Principle of algorithmic review in criminal proceedings.')).toBeVisible()
  await expect(proposal).toContainText('Using artificial intelligence tools in criminal proceedings requires technical transparency')
  await expect(proposal).toContainText('effective auditability and independent human reasoning.')
  await expect(page.locator('#prologo blockquote')).toHaveText('“A number can express a probability, but it should never be mistaken for a judgment. Artificial intelligence can be an assistant referee. Never the referee.”')
  await expect(page.locator('#creditos').getByText(/Your technical insight into artificial intelligence.*Monograph acknowledgements/)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Official text: Art. 18 CN' })).toBeVisible()
  await expect(page.getByText('Amendment to the CPPF (Federal Code of Criminal Procedure)')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Official text: Ley 27.785' })).toBeVisible()
})

test('conserva Glosario al cambiar de idioma en una pantalla alta', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1500 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('link', { name: 'Glosario', exact: true }).click()
  await expect(page).toHaveURL(/#glosario$/)
  await expect(page.locator('#creditos h2')).toBeInViewport()
  const switcher = page.getByRole('link', { name: 'EN — English' })
  await expect(switcher).toHaveAttribute('href', '/en/#glosario')
  await switcher.click()
  await expect(page).toHaveURL(/\/en\/#glosario$/)
  await expect(page.getByRole('heading', { name: 'Glossary' })).toBeInViewport()
})
