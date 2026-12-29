// Configuración del caso de estudio del Tema 8.
// Ejecuta las mismas siete pruebas sobre dos «versiones» de la tienda:
//   npm run caso:nueva      → la versión nueva (se entra con problem_user, que trae defectos)
//   npm run caso:corregida  → la versión corregida (se entra con standard_user)
// No es necesario modificar este archivo.
const { defineConfig } = require('@playwright/test');
const base = require('../../playwright.config.js');

module.exports = defineConfig({
  ...base,
  testDir: './pruebas',
  retries: 1, // como en el pipeline: si una prueba falla, se repite una vez
  outputDir: '../../test-results/caso',
  reporter: [
    ['list'],
    ['html', { outputFolder: '../../reportes/caso', open: 'never' }],
  ],
  projects: [
    { name: 'version-nueva', use: { ...base.projects[0].use, usuario: 'problem_user' } },
    { name: 'version-corregida', use: { ...base.projects[0].use, usuario: 'standard_user' } },
  ],
});
