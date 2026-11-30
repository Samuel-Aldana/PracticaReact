# WikiGame

WikiGame es un catálogo de videojuegos hecho con React. Reúne información de juegos y sus desbloqueables; permite consultar la portada, el listado, el detalle y los favoritos, además de añadir y editar juegos con sus pasos y formas de pago. La aplicación usa `games.json` como base de datos simulada mediante JSON Server.

## Instalar y ejecutar

1. Instala las dependencias con `npm install` dentro de la carpeta del proyecto.
2. En una terminal, ejecuta `npm run server` para iniciar la API en `http://localhost:5000/games`.
3. En otra terminal, ejecuta `npm run dev` y abre `http://localhost:3000`.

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
- [ ] RF-09: revisión de diseño responsivo.
- [x] RF-10: búsqueda por título y filtros combinados por categoría, dificultad y acceso a desbloqueables.
- [x] RF-11: filas dinámicas para desbloqueables, pasos y opciones de pago.
- [x] RF-12: favoritos guardados en JSON Server y página para consultarlos.
- [x] RF-13: validación con mensajes junto a los campos del formulario.
- [ ] RF-14: hay paginación local después de filtrar; falta conectarla a `_page` y `_per_page` de JSON Server.
- [ ] Retos opcionales de React 19.

## Decisiones técnicas

- Se conservó el nombre `games.json` para la base de datos y la colección se llama `games`.
- Los pasos se guardan dentro de cada desbloqueable. Las opciones de pago guardan cantidades numéricas y el nombre de su moneda.
- La portada copia la lista de juegos, la ordena por `createdAt` y toma los tres más recientes sin modificar el estado original.
- El listado calcula los resultados filtrados a partir de la lista original. El filtro de acceso revisa `paymentOptions`: sin opciones es gratis, `isPremium: false` es moneda del juego y `isPremium: true` es dinero real. La paginación actual muestra seis resultados por página después de filtrar.
- El detalle usa un `loader` de React Router para pedir un juego por su `id`. Si la API responde con error, `errorElement` muestra un mensaje y un enlace de regreso.
- Cada desbloqueable muestra sus propios pasos y las formas de pago guardadas en `paymentOptions`; las cantidades se presentan con su moneda.
- El mismo formulario sirve para crear y editar. En edición, el `loader` carga los datos antes de mostrarlo; al guardar se usa `PUT` y se conservan `id`, `favorite` y `createdAt`. Cada desbloqueable tiene sus propios pasos y puede tener varios pagos, cada uno con varios recursos o monedas. Si no se añade ningún pago, se guarda como gratis. Las cantidades y el año se convierten a número; los identificadores de las filas solo se usan en el formulario y no se envían a la API. El formulario solo navega al detalle cuando la API confirma que guardó el juego.
- El botón de eliminar pide confirmación antes de enviar `DELETE`. Si el servidor confirma, aparece un aviso y se vuelve al listado, que solicita los juegos actualizados. Si falla, el detalle permanece abierto y muestra el error.
- El botón de favoritos usa `PATCH` para guardar el cambio. La ruta `/games/favorite` muestra solo los juegos marcados; después de recargar, la API conserva esa selección.
- El formulario muestra errores al intentar guardar y los actualiza mientras se corrigen los campos. Comprueba textos, año, pasos y cantidades de los recursos antes de enviar la petición.
- Los retos opcionales de React 19 están pendientes.

## Capturas de pantalla

- [ ] Portada.
- [ ] Listado.
- [ ] Detalle.
- [ ] Formulario.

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
