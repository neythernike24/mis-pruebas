// La prueba de accesibilidad del Tema 7: el inicio de sesión cumple WCAG A y AA.
const { test, expect } = require('./caso');
const AxeBuilder = require('@axe-core/playwright').default;

test('el inicio de sesión cumple WCAG A y AA', async ({ page }) => {
  await page.goto('/');
  const resultado = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  expect(resultado.violations).toEqual([]);
});
