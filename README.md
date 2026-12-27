# Animalex Madrid

Cuaderno de campo para observar fauna en la Comunidad de Madrid. Mapa por satélite y topográfico, 58 zonas, 179 municipios, álbum de 76 especies y registro de avistamientos con foto.

Es una web estática: no hay que compilar ni instalar nada.

## Subirla a GitHub Pages

1. Crea un repositorio y sube todos los archivos de esta carpeta a la rama `main`. Incluye `.nojekyll`.
2. Entra en **Settings › Pages**. En **Source** elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. En uno o dos minutos estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

El GPS, la cámara y el uso sin cobertura necesitan HTTPS. GitHub Pages ya lo da.

## Probarla en un ordenador

```
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Con doble clic sobre `index.html` no funciona todo.

## Qué hace sin servidor

- **Cuaderno, fotos y avisos** se guardan solo en el dispositivo de cada persona. En *Objetivos* se puede guardar y recuperar una copia de seguridad.
- **Avisos en el mapa**: cada uno ve los suyos. Para que los vean los demás hace falta un servidor con base de datos.
- **Identificar la foto automáticamente** no está incluido: la persona elige el animal de una lista ordenada por probabilidad.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Página, estilos y portada |
| `app.js` | Funcionamiento de la aplicación |
| `mapa.js` | Visor del mapa, coordenadas y territorio |
| `datos.js` | Zonas, especies y autoría de las fotos |
| `geo.js` | Municipios, contorno y rejillas de citas |
| `fotos.js` | Almacén de fotos del dispositivo |
| `sw.js` | Uso sin cobertura. Sube el número de `V` cada vez que publiques cambios |
| `tutorial.mp4` | Vídeo de ayuda |

## Autoría y licencias

- Ortofoto y mapa topográfico: CC BY 4.0 scne.es, Instituto Geográfico Nacional. Color ajustado.
- Límites de municipios y espacios protegidos: CC BY 4.0 Comunidad de Madrid, simplificados.
- Citas de fauna: registros públicos de [GBIF](https://www.gbif.org), 2005 a 2026. **Una parte solo admite uso no comercial**: hay que retirarla antes de vender la aplicación.
- Fotografías de especies: Wikimedia Commons, con autor y licencia de cada una en `datos.js` y en *Objetivos › Autores*.
- Letras: IM Fell English, Courier Prime, Libre Franklin y Source Serif 4, licencia SIL OFL (`fuentes/LICENCIAS.txt`).

Las listas de especies y épocas conviene que las revise un naturalista antes de abrir la aplicación al público.
