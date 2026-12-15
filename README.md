# 🎮 Juegos mágicos

Portal de juegos educativos para chicos. Es una PWA: se instala en el celular o la tablet como una app,
abre en pantalla completa y funciona sin internet. Anda en celular, tablet y PC. Este portal, fue creado para mis hijos, con el fin de que puedan jugar algo que los haga pensar, no caigan en adiccion ni publicidades.

## Juegos

| Sección | Juego | Archivo |
|---|---|---|
| 👶 Más chiquitos | Teclado mágico | `index.html` |
| | Toca y aprende | `juegos/toca-y-aprende.html` |
| | Burbujas mágicas | `juegos/burbujas.html` |
| | ¡A meter goles! | `juegos/goles.html` (+ `escudo.png`) |
| 🔤 Letras y palabras | Escribir y escuchar, Mi álbum, Cuentos, Canciones | `index.html` |
| | Arma la palabra | `juegos/arma-la-palabra.html` |
| 🔢 Números | Número mágico, ¿Cuántos hay?, ¿Dónde hay más? | `index.html` |
| 🧠 Pensar y desafíos | Trivia divertida (fácil y difícil) | `juegos/trivia.html` |
| | Ajedrez para campeones | `juegos/ajedrez.html` |
| | Vierte | `juegos/vierte.html` |
| | Buscaminas | `juegos/buscaminas.html` |
| | Torre alta | `juegos/torre-alta.html` |

Otros archivos:

| Archivo | Qué es |
|---|---|
| `juegos/comun.js` | Botón 🏠 para volver al portal (en los juegos de los más chiquitos hay que mantenerlo apretado) |
| `manifest.webmanifest` | Datos de la app (nombre, ícono, pantalla completa) |
| `sw.js` | Service worker: guarda todo para usarlo offline |
| `icons/` | Íconos de la app |
| `assets/` | `tema.css` (diseño compartido) y `fredoka.woff2` (tipografía local) |
| `render.yaml` | Configuración para Render (opcional) |

## Agregar un juego nuevo

1. Copiá el `.html` a `juegos/`.
2. Antes de `</head>` agregá `<link rel="stylesheet" href="../assets/tema.css">` y antes de `</body>`: `<script src="comun.js"></script>`
   (para un juego de bebés: `<script src="comun.js" data-hold="1"></script>`).
3. Sumá una tarjeta en `index.html` (sección que corresponda) con `href="juegos/tu-juego.html"`.
4. Sumá el archivo a la lista `FILES` de `sw.js` y subí `VERSION` (por ejemplo `juegos-v3`).

## Subirlo a Render (gratis)

1. Creá un repositorio en GitHub (puede ser privado) y subí todos estos archivos a la raíz.
2. En https://dashboard.render.com → **New** → **Static Site** → elegí el repositorio.
3. **Build Command:** vacío · **Publish Directory:** `.`
4. **Create Static Site**. Te da una URL tipo `https://juegos-magicos.onrender.com`.

(Alternativa: **New → Blueprint** con el `render.yaml` incluido.)

Cada `git push` actualiza el sitio solo.

## Instalarlo

- **Android:** abrí la URL en Chrome → menú ⋮ → **Instalar app**.
- **iPhone / iPad:** abrí la URL en Safari → Compartir → **Agregar a inicio**.
- **PC:** en Chrome o Edge aparece un ícono de "Instalar" en la barra de direcciones (o usalo directo desde el navegador).

## Cosas para saber

- **Voz:** usa la voz del dispositivo. Si en Android suena en otro idioma: Ajustes → Accesibilidad →
  Salida de texto a voz → motor de Google → idioma **Español**.
- Cuentos y canciones salen de plantillas locales; el proyecto no usa internet ni IA.
- **Estrellas, niveles, álbum y récords** se guardan en cada dispositivo por separado.
# juegos-magicos
