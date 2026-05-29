# Semana 3: Gestión Dinámica del DOM con Persistencia

Esta semana trata sobre la manipulación interactiva de los elementos HTML mediante la API del DOM en JavaScript, y la persistencia de datos en el navegador del cliente.

## Temas Aprendidos
- **Selección de Elementos**: Uso de los métodos de selección `document.getElementById` y `document.querySelector` para apuntar a inputs, botones y listas.
- **Creación dinámica de nodos**: Generación dinámica de etiquetas `<li>`, `<span>` y `<button>` usando `document.createElement`.
- **Modificación e inserción**: Modificación de textos usando `.textContent` e inserción en el flujo visual mediante `.appendChild`.
- **Eliminación interactiva**: Eliminación de nodos del DOM en respuesta a eventos del usuario usando `.removeChild` desde su contenedor padre.
- **Persistencia con Local Storage**: Conversión de arreglos de datos en memoria a formato JSON (`JSON.stringify`) y guardado síncrono en el navegador. Recuperación y parseo de datos (`JSON.parse`) para reconstruir la lista al recargar.

## Ejecución
1. Abre el archivo `semana_3/manipulacion_dom.html` en el navegador.
2. Escribe una nota en el cuadro de texto y haz clic en "Agregar".
3. Recarga la página (F5) para confirmar que las notas se mantienen almacenadas en el navegador.
4. Presiona el botón "Eliminar" de cualquier nota para borrarla tanto de la pantalla como del almacenamiento local.
