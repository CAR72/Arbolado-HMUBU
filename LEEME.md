# Inventario de arbolado · app de campo para Android (v3: ISA/VTA + QTRA)

App web instalable (PWA). Una vez instalada funciona sin cobertura, toma la posición GPS en ETRS89 UTM 30N (EPSG:25830), hace fotos y exporta todo en un ZIP listo para QGIS.

## Qué hay en la carpeta

- `index.html` — la app completa
- `manifest.webmanifest` — nombre e icono para instalarla
- `sw.js` — guarda la app en el móvil para usarla sin conexión
- `icons/`, `fonts/` — icono y tipografías (van dentro para no depender de internet)

## Publicarla en GitHub Pages (gratis, unos 10 minutos)

El GPS y la instalación solo funcionan si la app se sirve por **https**. GitHub Pages lo da gratis.

1. Crea una cuenta en github.com, si no la tienes.
2. Pulsa **New repository**. Nombre, por ejemplo, `qtra`. Márcalo como **Public** y créalo.
3. En el repositorio, pulsa **Add file → Upload files** y arrastra **el contenido** de esta carpeta (no la carpeta en sí): `index.html`, `manifest.webmanifest`, `sw.js` y las carpetas `icons` y `fonts`. Pulsa **Commit changes**.
4. Ve a **Settings → Pages**. En *Branch* elige `main` y carpeta `/ (root)`. Guarda.
5. En uno o dos minutos la app estará en `https://TU-USUARIO.github.io/qtra/`.

> Un repositorio público deja ver el código de la app, no tus datos. Los datos de campo nunca salen del móvil salvo cuando exportas.

## Instalarla en el Android

1. Abre la dirección con **Chrome** en el móvil.
2. Pulsa **Instalar app** (o menú ⋮ → *Añadir a pantalla de inicio* / *Instalar aplicación*).
3. La primera vez que pulses **Tomar GPS**, acepta el permiso de ubicación.
4. Ábrela una vez con cobertura; a partir de ahí funciona sin conexión.

## Uso en campo

- **Tomar GPS**: escucha la señal y se queda con la lectura más precisa. Se fija sola al bajar de ±4 m, o cuando pulses *Fijar esta posición*. La precisión se guarda con cada árbol (verde ≤5 m, amarillo ≤15 m, naranja peor).
- **Escribir X/Y**: para meter coordenadas a mano (de un GPS de mano o del ortofoto).
- **Hacer foto**: abre la cámara. Las fotos se reducen a 1600 px y se nombran con el código del árbol (`A-014_01.jpg`).

## Exportar y llevar a QGIS

**Exportar** descarga `arbolado_QTRA_AAAA-MM-DD.zip` con:

- `.geojson` — un punto por árbol en EPSG:25830, con el riesgo más alto, categoría, actuación y nombres de fotos. Se arrastra directamente a QGIS.
- `.csv` — una fila por parte evaluada, separado por `;` y con coma decimal (abre bien en Excel en español). Incluye X/Y, precisión, rangos, notación QTRA y riesgo.
- `fotos/` — todas las fotos.

**Importante:** los datos se guardan solo en ese móvil (y se borran si desinstalas la app o limpias los datos de Chrome). Exporta al acabar cada jornada. La app avisa si pasa una semana sin exportar.

## Cómo está organizada la ficha (v3)

Cada árbol tiene tres pestañas:

- **Datos** — identificación, GPS, fotos y dendrometría (bloques A–B). El interruptor **Árbol sin defectos · modo rápido** deja solo lo esencial para árboles sanos.
- **ISA/VTA** — entorno, vitalidad, perfil de fallo, cargas, defectos por zona (copa, tronco, raíces), martillo y pruebas instrumentales (t/R), **partes de interés** (bloque I), cierre y **clase final A–D** con sugerencia automática.
- **QTRA** — una evaluación por cada parte del bloque I, con sugerencia de probabilidad de fallo a partir de la ISA, riesgo residual tras la medida, actuación, prioridad y revisión.

Los botones **i** muestran la definición de cada término. Las fichas guardadas con versiones anteriores se convierten solas al abrir la app.

## Fichas de cada árbol (PDF)

Cada ficha ocupa dos hojas A4 (una si el árbol está en modo rápido). Hoja 1: datos del árbol, dos planos de localización (situación sobre el mapa base del IGN y detalle sobre la ortofoto PNOA, con escala y norte), entorno y vitalidad, defectos por zona, mediciones y clase VTA. Hoja 2: hasta 4 fotos, la evaluación QTRA de cada parte con su riesgo residual, la conclusión y espacio para firma. Incluye las coordenadas ETRS89 UTM 30N y un enlace a Google Maps.

- **Desde el móvil:** abre un árbol y pulsa **Ficha** → **Imprimir / PDF** → *Guardar como PDF*.
- **Desde el PC (recomendado para lotes):** abre la misma dirección de la app en Chrome o Edge del ordenador, pulsa **Importar** y elige el ZIP exportado desde el móvil. Luego **Fichas** genera una por árbol (o solo las que filtres con el buscador), una por página A4. **Imprimir / PDF** → *Guardar como PDF*.
- En la barra de la ficha puedes escribir una **cabecera** (entidad o proyecto); se recuerda para la próxima vez.
- Los planos se descargan del IGN en el momento: hace falta conexión al generar la ficha.

Importar en el PC no borra nada: añade los árboles del ZIP y actualiza los que ya existían con el mismo identificador.

## Publicar una versión nueva

Sube los ficheros cambiados al repositorio y, en `sw.js`, sube el número de `VERSION` (ahora `"qtra-v3"`). Los móviles cogerán la versión nueva la próxima vez que abran la app con cobertura. Los datos guardados no se tocan.

## Notas del método

- Tablas y VOSL (2.400.000 €) de la *Nota de procedimiento QTRA* v5.3.9 en español (enero 2025).
- El cálculo supone distribución uniforme dentro de cada rango. Coincide con los 3 ejemplos de la nota y con 21 de 26 evaluaciones de informes publicados, pero no es la calculadora oficial: para informes formales, contrasta con ella.
- La posición del GPS (WGS84) se toma como ETRS89 sin transformar (diferencia en torno al metro). Siempre huso 30, aunque el punto caiga en el 29 o el 31.
