# Prompts del Tema 1: Por qué automatizar: la pirámide y la IA

**Momento de IA:** Explicar la prueba de humo línea por línea.

**Qué verifica usted antes de aceptar la respuesta:** Que la explicación coincide con lo que pasa al ejecutarla.

## Prompt 1.1: explicar la prueba de humo

```
Actúa como un profesor de automatización de pruebas que explica a alguien que nunca ha programado.
Explícame línea por línea esta prueba de Playwright, en español y con palabras simples.
Al final, dime qué tendría que pasar en la página para que la prueba falle.

const { test, expect } = require('@playwright/test');

test('la tienda de demostración abre y muestra el inicio de sesión', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});
```

**Comprobación:** cambie `'Swag Labs'` por otro texto, ejecute `npm run test:ui` y confirme que la prueba falla como dijo la IA. Luego déjela como estaba.

*Fecha de verificación: [completar al producir el Tema 1].*
