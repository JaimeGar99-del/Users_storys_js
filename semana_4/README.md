# Semana 4: Aplicación Web Integral con Persistencia y Consumo de APIs

Esta semana consolida todos los conceptos aprendidos a lo largo del módulo en una mini aplicación de gestión de tareas que se sincroniza con un servidor externo usando Fetch API y gestiona el almacenamiento local.

## Temas Aprendidos
- **Consumo de APIs (Fetch API)**: Realización de solicitudes HTTP asíncronas con los métodos:
  - `GET`: Para recuperar la lista de tareas iniciales del servidor.
  - `POST`: Para simular el guardado de una nueva tarea en el servidor.
  - `PUT`: Para simular la actualización del estado de una tarea (completado/pendiente).
  - `DELETE`: Para simular la remoción de una tarea en el servidor.
- **Manejo de asincronía**: Uso de `async/await` y bloques `try...catch` para la captura y control de excepciones en la comunicación con el servidor.
- **Interacción y Persistencia**: Fusión de datos locales en `localStorage` con la base de datos externa para garantizar el acceso off-line y on-line a la aplicación.
- **Manipulación dinámica**: Inserción, actualización y borrado reactivo de elementos visuales en el DOM.

## Ejecución
1. Abre el archivo `semana_4/index.html` en tu navegador.
2. La aplicación cargará automáticamente 5 tareas de prueba desde la API pública JSONPlaceholder.
3. Puedes marcar una tarea como completada (haciendo clic en su nombre) o eliminarla con su respectivo botón.
4. Usa el formulario para registrar una tarea personalizada. Verás en la consola del desarrollador (F12) las llamadas de red realizadas por cada acción.
