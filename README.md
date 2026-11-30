# WikiGame

WikiGame es un catálogo de videojuegos hecho con React. Reúne información de juegos y sus desbloqueables; permite consultar la portada, el listado, el detalle y los favoritos, además de añadir y editar juegos con sus pasos y formas de pago. La aplicación usa `games.json` como base de datos simulada mediante JSON Server.

## Instalar y ejecutar

1. Instala las dependencias con `npm install` dentro de la carpeta del proyecto.
2. En una terminal, ejecuta `npm run server` para iniciar la API en `http://localhost:5000/games` (si ya está encendida, usa esa instancia).
3. En otra terminal, ejecuta `npm run dev` y abre la dirección que muestre Vite (normalmente `http://localhost:3000`).

La aplicación solicita los datos a `/api/games`. El proxy de Vite envía esa ruta a JSON Server.

## Requisitos de la actividad

- [x] RF-01: layout con navegación y enlace activo.
- [x] RF-02: portada con `Hero`, tarjetas reutilizables y tres juegos recientes.
- [x] RF-03: listado con carga, error, estado vacío y descripción expandible.
- [x] RF-04: detalle con ruta dinámica, `loader`, datos del juego, autor, desbloqueables y pasos.
- [x] RF-05: formulario controlado para crear juegos con autor, desbloqueables, pasos y opciones de pago.
- [x] RF-06: editar juegos desde el detalle con datos precargados y guardar mediante `PUT`.
- [x] RF-07: eliminar juegos desde el detalle con confirmación, mensaje y regreso al listado.
- [x] RF-08: página 404 general y error para el ID inexistente en detalle o edición.
- [x] RF-09: diseño adaptable con navegación y columnas que se ajustan al ancho de pantalla; comprobación visual manual pendiente.
- [x] RF-10: búsqueda por título visible desde la portada y filtros combinados por categoría, dificultad y acceso a desbloqueables en el listado.
- [x] RF-11: filas dinámicas para desbloqueables, pasos y opciones de pago.
- [x] RF-12: favoritos guardados en JSON Server y página para consultarlos.
- [x] RF-13: validación con mensajes junto a los campos del formulario.
- [x] RF-14: paginación de seis juegos por página con `_page` y `_per_page` de JSON Server; favoritos y el filtro de acceso anidado usan paginación local.
- [ ] RT-01: formulario con Action y `useActionState`.
- [ ] RT-02: botón con `useFormStatus`.
- [x] RT-03: corazón optimista con `useOptimistic`.
- [ ] RT-04: datos con `use()` y `Suspense`.
- [x] RT-05: `<title>` propio en cada página.
- [x] RT-06: componente `Input` con `ref` como prop para enfocar el primer error.

## Decisiones técnicas

- Se conservó el nombre `games.json` para la base de datos y la colección se llama `games`.
- Los pasos se guardan dentro de cada desbloqueable. Las opciones de pago guardan cantidades numéricas y el nombre de su moneda.
- La portada copia la lista de juegos, la ordena por `createdAt` y toma los tres más recientes sin modificar el estado original.
- La portada tiene un buscador controlado. Al enviarlo, abre `/games?search=...`; el listado lee ese parámetro y permite seguir cambiando el texto sin perder el filtro al recargar.
- El listado general pide páginas de seis juegos a JSON Server. El servidor aplica la búsqueda por título, categoría y dificultad, y devuelve el total de resultados. Favoritos filtra primero los juegos con `favorite: true` y después pagina esa lista en el navegador. El filtro de acceso también usa paginación local porque revisa `paymentOptions` dentro de listas anidadas: sin opciones es gratis, `isPremium: false` es moneda del juego y `isPremium: true` es dinero real.
- El detalle usa un `loader` de React Router para pedir un juego por su `id`. Si la API responde con error, `errorElement` muestra un mensaje y un enlace de regreso.
- Cada desbloqueable muestra sus propios pasos y las formas de pago guardadas en `paymentOptions`; las cantidades se presentan con su moneda.
- El mismo formulario sirve para crear y editar. En edición, el `loader` carga los datos antes de mostrarlo; al guardar se usa `PUT` y se conservan `id`, `favorite` y `createdAt`. Cada desbloqueable tiene sus propios pasos y puede tener varios pagos, cada uno con varios recursos o monedas. Si no se añade ningún pago, se guarda como gratis. Las cantidades y el año se convierten a número; los identificadores de las filas solo se usan en el formulario y no se envían a la API. El formulario solo navega al detalle cuando la API confirma que guardó el juego.
- El botón de eliminar pide confirmación antes de enviar `DELETE`. Si el servidor confirma, aparece un aviso y se vuelve al listado, que solicita los juegos actualizados. Si falla, el detalle permanece abierto y muestra el error.
- El botón reutilizable de favoritos usa `useOptimistic` dentro de una transición: el corazón cambia de inmediato; solo se actualiza el estado confirmado cuando el `PATCH` responde bien. Si falla, vuelve al valor anterior y aparece un aviso. Está en cada tarjeta y en el detalle. La ruta `/games/favorite` muestra solo los juegos marcados.
- El formulario muestra errores al intentar guardar y los actualiza mientras se corrigen los campos. Comprueba textos, año, pasos y cantidades de los recursos antes de enviar la petición.
- La navegación se acomoda en dos filas en pantallas pequeñas; las tarjetas y campos pasan de una columna a varias según el ancho disponible.
- Elegí RT-03 porque aprovecha el favorito ya existente y hace visible la espera de la API; RT-05 porque cada ruta puede dar contexto en la pestaña del navegador; y RT-06 porque reutiliza los campos y lleva el foco al primer error del formulario. El componente `Input` recibe `ref` directamente, sin `forwardRef`.

## Capturas de pantalla

### Portada

![Portada de WikiGame](src/assets/Capturas/Portada.png)

### Listado

![Listado de juegos](src/assets/Capturas/Listado.png)

### Detalle

![Detalle de un juego](src/assets/Capturas/Detalle.png)

### Formulario

![Formulario para añadir un juego](src/assets/Capturas/Formulario.png)

## Comprobación manual

1. Inicia la API con `npm run server` y la aplicación con `npm run dev` en terminales separadas.
2. Abre `/games`: deben aparecer seis tarjetas en la primera página y las restantes al pulsar **Siguiente**. En la pestaña Red del navegador, comprueba que la petición contiene `_page=2` y `_per_page=6`.
3. Escribe `Hollow` en el buscador de la portada y pulsa **Buscar**: debe abrir `/games?search=Hollow` y mostrar solo los títulos coincidentes. Cambia categoría o dificultad: el total y las páginas deben actualizarse. Prueba también el filtro de acceso y `/games/favorite`.
4. En las herramientas del navegador, prueba anchos de 360, 768 y 1280 píxeles en portada, listado, detalle y formulario. El contenido debe caber sin desplazamiento horizontal.
5. En una tarjeta o en el detalle, pulsa el corazón: debe cambiar antes de que termine el `PATCH`. Si el servidor falla, debe volver a su estado anterior. En `/games/favorite` solo deben verse los juegos con `favorite: true`.
6. Navega por las páginas y mira el título de la pestaña. En el formulario vacío, pulsa **Guardar juego**: el foco debe saltar al primer campo con error.

## Problemas encontrados y cómo los resolví

### Modelo de datos de los videojuegos

- Al inicio, puse una sola lista de pasos en cada videojuego, aunque cada juego tenía varios desbloqueables. También guardé costos como textos, por ejemplo `220 Geo`, y asigné la misma fecha de creación a los ocho juegos.
- Para corregirlo, pasé `steps` a cada objeto de `unlockables`, representé los pagos con cantidades numéricas y monedas en `paymentOptions`, y asigné fechas `createdAt` distintas. Así cada desbloqueable conserva sus instrucciones y los juegos se pueden ordenar por fecha.

### Rutas y componentes de React

- Al inicio, mezclé etiquetas JSX con las propiedades de las rutas, dejé las páginas como fragmentos sueltos y coloqué `Outlet` dentro de la navegación. La primera versión de `MainLayout` tampoco devolvía JSX.
- Para corregirlo, convertí cada página en un componente exportado, definí las rutas como objetos dentro de `createBrowserRouter`, hice que `App` devolviera `RouterProvider` y dejé `Navbar` y `Outlet` como elementos del layout. Comprobé que el texto de la página cambiaba entre Inicio, Juegos y una ruta desconocida.

### Estado en el componente Home

- Al inicio, declaré una función `Juegos` dentro de `Home` después del `return` y escribí `useState([games])`, usando `games` antes de definirlo. Por estar después del `return`, esa función no se ejecutaba.
- Para corregirlo, quité la función adicional y declaré `const [games, setGames] = useState([])` directamente dentro de `Home`, antes del `return`. El estado comienza como una lista vacía para recibir los juegos del servidor.

### Consulta de juegos desde Home

- Al inicio, dejé `useEffect` sin cerrar y escribí `../api/games/` como código suelto. Eso impedía que el archivo compilara y no enviaba una petición al servidor.
- Para corregirlo, cerré el efecto y usé `fetch('/api/games')`. Después convertí la respuesta con `response.json()` y guardé los datos con `setGames(data)`. Comprobé en la página que el estado contiene ocho juegos.

### Selección de juegos recientes

- Al inicio, intenté crear `recentGames` como una función dentro de `Home` y puse `export default` dentro del componente. Eso produjo un error de sintaxis; además, las tarjetas seguían usando directamente `games`.
- Para corregirlo, declaré `recentGames` como una lista antes del `return` y usé `recentGames.map(...)` para mostrar las tarjetas. Primero tomé las últimas tres posiciones, pero eso dependía del orden del JSON; después copié `games`, lo ordené por `createdAt` de más nuevo a más antiguo y tomé los primeros tres. Dejé `export default Home` al final del archivo.

### Paginación del listado

- Al inicio, cargaba todos los juegos y usaba `slice` para mostrar seis por página. La pantalla funcionaba, pero la API no estaba paginando como pide la actividad.
- Para corregirlo, envié `_page` y `_per_page` a JSON Server y usé `data`, `items` y `pages` de su respuesta. Conservé el filtrado local para el tipo de acceso porque está dentro de los pagos de cada desbloqueable.

### Página de favoritos

- Al inicio, calculaba la lista de favoritos, pero la pantalla podía mostrar los datos de la página general devuelta por la API. Por eso aparecían juegos sin marcar.
- Para corregirlo, la página de favoritos ahora usa únicamente los registros con `favorite: true` antes de paginar. El corazón de cada tarjeta permite ver si está marcado y cambiarlo.

### Foco del formulario con referencias

- Al intentar guardar referencias dinámicas de todos los campos, ESLint marcó `Cannot access refs during render`. Esa forma de registrar los campos complicaba el formulario.
- Para corregirlo, el componente `Input` recibe directamente el `ref` del título. El formulario usa su propio `ref` para encontrar y enfocar los demás campos inválidos, sin guardar una referencia por cada fila dinámica. Después de este cambio, `npm run lint` termina sin errores.

### Buscador difícil de encontrar

- Al inicio, la búsqueda por título estaba dentro de `/games`, pero la portada no tenía un buscador visible. Al entrar a la página principal parecía que esa función faltaba.
- Para corregirlo, añadí el campo de búsqueda a la portada. Al enviarlo, abre el listado con el título en la URL; el listado lee ese valor, muestra los resultados y permite modificar la búsqueda allí mismo.
