# Resumen revisado contra el reporte

Versión nueva: **7 pruebas, 6 pasaron, 1 falló, 0 inestables**.

| Lo que dijo la IA | Lo que se comprobó | ¿Se acepta? |
| --- | --- | --- |
| Falló 1 de 7: la compra | El reporte muestra 6 en verde y 1 en rojo, con ese nombre | Sí |
| Cambió el localizador del total | La compra se detuvo antes: la captura muestra la pantalla de los datos de envío, y el total aparece en la pantalla siguiente | No |
| Solución: actualizar la prueba | La prueba escribió bien los datos; la tienda puso el apellido en el campo del nombre | No |
| Se puede publicar | Nadie puede terminar una compra | No |

La IA contó bien los fallos y se equivocó en la causa, porque solo leyó el texto del error. La captura lo aclara.

**Mensaje para el equipo (revisado)**

> Hola, equipo. En la versión nueva pasaron 6 de 7 pruebas. Falla «compra completa de la mochila», también al repetirla. Falla la aplicación, no la prueba: al escribir el apellido, la tienda lo pone en el campo del nombre, después reclama que falta el apellido y no deja continuar. Adjunto la captura.
