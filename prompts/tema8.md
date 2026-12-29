# Prompts del Tema 8: Caso de estudio, ¿publicamos la versión nueva?

**Momento de IA:** Resumir el fallo, revisar la recomendación y armar un plan de estudio.

**Qué verifica usted antes de aceptar la respuesta:** Que la causa del fallo coincide con la captura, y que la recomendación no dice nada que usted no haya comprobado.

Puede usar cualquier asistente gratuito (ChatGPT, Claude, Gemini o Copilot).

## Prompt 8.1: resumir el fallo de la versión nueva

```
Actúa como un tester que informa a su equipo.
Necesito: resumir este fallo y decir si parece un problema
  de la prueba o de la aplicación.
Herramienta: reporte de Playwright.
Contexto: siete pruebas sobre la versión nueva de una tienda
  de práctica; en la versión anterior pasaban todas.
Datos: [pegue los contadores y el error de la prueba que falló].
Formato: cuántas pasaron y fallaron, causa probable, qué evidencia
  la apoya y qué falta comprobar antes de decidir.
```

**Comprobación antes de aceptar el resumen:**

| Revise | Cómo se comprueba |
| --- | --- |
| Números y nombre | Son los mismos del reporte: 6 pasaron, 1 falló, «compra completa de la mochila». |
| Causa | Abra la captura. Si la IA culpa al localizador del total, compruebe en qué pantalla se detuvo la compra: el total está en la pantalla siguiente. |
| Evidencia | La IA separa lo que dice el error de lo que supone. Lo que supone no se envía al equipo sin comprobarlo. |
| Conclusión | Si recomienda publicar o cambiar la prueba, pregúntese si esa conclusión sale de una causa comprobada. |

Ejemplo (`practicas/tema8/inicio/resumen-ia.md`): una respuesta típica cuenta bien los fallos, atribuye la causa a un cambio de localizador y concluye que se puede publicar. Corrección: la tienda pierde el apellido y la compra no avanza; falla la aplicación. Solución en `practicas/tema8/solucion/resumen-revisado.md`.

Si su asistente acepta imágenes, repita el prompt con la captura del reporte y compare las dos respuestas. Hágalo solo con aplicaciones de práctica: una captura de su empresa puede mostrar datos reales.

## Prompt 8.2: revisar la recomendación antes de enviarla

Primero escriba usted la recomendación con la plantilla `practicas/tema8/inicio/informe-decision.md`. Después, pida la revisión.

```
Actúa como el responsable de un proyecto que no conoce de pruebas.
Necesito: que leas esta recomendación y me digas qué no se entiende,
  qué pregunta te queda sin responder y qué palabra técnica sobra.
Contexto: debo recomendar si se publica la versión nueva de una tienda.
Datos: [pegue su recomendación, sin datos reales].
Formato: una lista corta de observaciones; no la reescribas
  ni agregues información que no esté en el texto.
```

**Comprobación:** usted decide qué observaciones acepta. Si la IA agregó un dato, una fecha o una causa que no estaba en su texto, descártelo. Al final, lea la primera línea: debe decir si se publica o no.

## Prompt 8.3: armar un plan de estudio después del curso

```
Actúa como un mentor de automatización de pruebas.
Necesito: un plan para seguir aprendiendo, en tres etapas y en orden.
Contexto: terminé un curso con Postman, Newman, Playwright con JavaScript,
  Page Object Model, Git y GitHub Actions. Mi trabajo hoy: [descríbalo].
  Quiero especializarme en: [rendimiento, seguridad, móvil, regresión visual,
  contratos, accesibilidad, IA aplicada a pruebas o certificación].
Datos: puedo dedicarle [cuántas] horas por semana.
Formato: por etapa, qué aprender, un recurso oficial y gratuito
  y una pieza concreta para agregar al repositorio del curso.
```

**Comprobación:** abra cada recurso antes de empezar. Debe existir, ser de la organización que dice la IA y seguir siendo gratuito. La IA suele proponer enlaces que ya no existen y herramientas que cambiaron de nombre. Compare el plan con la propuesta de la presentación del Tema 8: primero la base y después una especialización.

## Prompt de rescate

```
Explícame este error como a alguien que nunca ha programado,
y dime qué puedo revisar primero:
[pegue aquí el mensaje de error completo]
```

Recuerde: en las pruebas solo se usan los usuarios de demostración que publica la tienda. Nunca pegue usuarios, contraseñas, capturas ni direcciones internas de su empresa.

*Fecha de verificación: 23/12/2026 (`npm run caso:nueva`: 6 en verde y 1 en rojo, también al reintentar; `npm run caso:corregida`: 7 en verde; prompts por probar en al menos dos asistentes).*
