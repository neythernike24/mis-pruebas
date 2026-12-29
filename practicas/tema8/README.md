# Práctica del Tema 8: ¿publicamos la versión nueva?

Usted repite el caso de estudio de la presentación. Ana es la única tester de una tienda en línea y le preguntan si la versión nueva está lista. Las pruebas ya están escritas: el trabajo consiste en ejecutarlas, entender el fallo, revisar lo que dice la IA y redactar la recomendación. La práctica no se califica ni se entrega: al final de cada paso está el resultado esperado para que usted lo compruebe.

La historia es inventada, pero los resultados son reales. La tienda es SauceDemo: la «versión nueva» es la que se ve al entrar con `problem_user`, un usuario que la tienda ofrece con defectos puestos a propósito, y la «versión corregida» es la que se ve con `standard_user`. El servicio de pedidos lo representa Restful-Booker, que es otra aplicación y no está conectada con la tienda.

## Archivos

- `caso.config.js`: define las dos versiones. No se modifica.
- `pruebas/`: las siete pruebas del curso (humo, inicio de sesión, carrito, compra, híbrida y accesibilidad). Son las mismas de los Temas 1 a 7; solo cambia el usuario con el que se entra.
- `inicio/resumen-ia.md`: un resumen típico de un asistente de IA, sin revisar. Úselo en el paso 4 si su asistente no responde.
- `inicio/informe-decision.md`: la plantilla de la recomendación, para completar en el paso 5.
- `solucion/resumen-revisado.md` y `solucion/informe-decision.md`: el resumen corregido y la recomendación terminada, para comparar.

Estas pruebas no se copian a `ui/tests/`: se ejecutan desde aquí, y por eso `npm run test:ui` y su pipeline siguen en verde.

## Comandos

En la terminal, desde la carpeta del repositorio:

| Comando | Qué hace |
| --- | --- |
| `npm run test:api` | Prueba el servicio de pedidos |
| `npm run caso:nueva` | Ejecuta las siete pruebas de pantalla sobre la versión nueva |
| `npm run caso:corregida` | Ejecuta las mismas siete pruebas sobre la versión corregida |
| `npm run reporte:caso` | Abre el reporte de la última ejecución del caso; se cierra con Ctrl + C |

## Pasos

1. **Probar el servicio.** Ejecute `npm run test:api`.
   Resultado esperado: 40 peticiones, 72 aserciones y 0 en la columna `failed`. El servicio responde bien, pero ninguna de esas aserciones abrió la tienda: todavía no se puede recomendar la publicación.

2. **Probar la pantalla de la versión nueva.** Ejecute `npm run caso:nueva`.
   Resultado esperado: `1 failed` y `6 passed`. La que falla es «compra completa de la mochila», y falla también en el reintento (`retry #1`), así que no es una prueba inestable. En este paso el rojo es correcto.

3. **Averiguar si falla la prueba o la aplicación.** Ejecute `npm run reporte:caso`, abra la prueba en rojo y mire la captura.
   Resultado esperado: el error dice que no encontró el total (`total-label`), pero la captura muestra otra cosa. La tienda sigue en los datos de envío: el campo del nombre dice «Prueba», que era el apellido; el campo del apellido está vacío, y aparece `Error: Last Name is required`. La prueba escribió bien los datos. Falla la aplicación.

4. **Revisar el resumen de la IA.** Pida el resumen con el prompt 8.1 de `prompts/tema8.md` o abra `inicio/resumen-ia.md`. Compare cada afirmación con el reporte y con la captura.
   Resultado esperado: el número de fallos coincide, pero la causa «cambió el localizador» es falsa, y también lo son las conclusiones que salen de ella. Compare su revisión con `solucion/resumen-revisado.md`.

5. **Mirar la tienda y redactar la recomendación.** Entre a <https://www.saucedemo.com/> con `problem_user` / `secret_sauce` y observe las fotos del catálogo. Después complete `inicio/informe-decision.md`.
   Resultado esperado: los seis productos tienen la misma foto. Ninguna de las siete pruebas lo detectó, porque ninguna mira las fotos. Su recomendación dice que no se publique, explica el motivo sin palabras técnicas, incluye los dos defectos y termina con el siguiente paso. Compárela con `solucion/informe-decision.md`.

6. **Comprobar la versión corregida.** Ejecute `npm run caso:corregida`.
   Resultado esperado: `7 passed`. Las pruebas son las mismas; cambió la evidencia, y por eso cambia la recomendación. Entre a la tienda con `standard_user` y confirme que cada producto tiene su foto, porque eso no lo comprueba ninguna prueba.

## Si algo falla

| Qué ve | Qué hacer |
| --- | --- |
| `Missing script: "caso:nueva"` | Su copia del repositorio es anterior a este tema. Descargue de nuevo el ZIP del aula virtual |
| `Executable doesn't exist` | Falta el navegador: `npx playwright install chromium` |
| `Cannot find module '@playwright/test'` | Faltan las herramientas: `npm install` |
| Fallan las siete pruebas | La tienda no responde o no hay conexión. Abra <https://www.saucedemo.com/> en su navegador y repita cuando cargue |
| `caso:nueva` muestra `7 passed` | Revise que ejecutó `caso:nueva` y no `caso:corregida`; el nombre de la versión aparece entre corchetes en cada línea |

Los prompts de este tema están en `prompts/tema8.md`. El último sirve para armar su plan de estudio después del curso.
