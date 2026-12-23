# Práctica del Tema 3: la colección con sus primeras pruebas

Se parte de seis peticiones ya creadas y se les agregan los scripts que guardan variables y las aserciones.

- `inicio/restful-booker.postman_collection.json`: las seis peticiones sin aserciones (solo la `00` trae su prueba del Tema 1). Impórtela en Postman junto con el entorno `api/entornos/restful-booker.postman_environment.json`.
- `solucion/restful-booker.postman_collection.json`: la colección completa, con todo en verde. Es la misma que queda en `api/colecciones/`.

| Petición | Qué verifica | Guarda |
| --- | --- | --- |
| 00 - Comprobar que la API está en línea | 201 | — |
| 01 - Listar reservas | 200 y que es una lista | `bookingId` |
| 02 - Consultar una reserva | 200, campos, tipos y tiempo | — |
| 03 - Consultar una que no existe | 404 | — |
| 04 - Pedir token | 200 y que trae un token | `token` |
| 05 - Borrar sin token | 403 | — |

Momento de IA: `prompts/tema3.md` (casos de prueba y aserciones). Cada aserción que proponga la IA se rompe a propósito antes de aceptarla.

**Entrega:** la captura de la ejecución completa (botón **Run** de la colección) con todas las pruebas en verde. También puede ejecutarla sin abrir Postman con `npm run test:api` (se explica en el Tema 4).

En este tema no se borra con token: el flujo crear, consultar y borrar una reserva propia llega en el Tema 4.

Los pasos están en la Guía de Práctica del Tema 3.
