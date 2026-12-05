# Portfolio de Federico Aris

El sitio abre en una página de inicio liviana con toda la información (proyectos, cómo trabajo, stack, formación y contacto), pensada para leerla rápido, en español o inglés y con tema claro u oscuro. Desde ahí se puede entrar a la otra versión del portfolio, un cuarto en 3D: el monitor muestra Pinatech, el póster es AulaQuest, la PC es mi stack, la biblioteca es mi formación y el celular es para contactarme.

Se puede ver como maqueta desde afuera o **entrar y recorrerlo en primera persona**:

- Arrastrá para mirar alrededor.
- Caminá con WASD (Shift para correr), girá con las flechas o Q/E, o hacé clic en el piso para ir hasta ahí. La ruedita también avanza.
- Tocá un objeto y la cámara se acerca a verlo mientras se abre su sección en un modal.

**En vivo:** https://aris-federico.github.io

## Tecnologías

- **Angular 21** con componentes standalone, signals y sin zone.js.
- **Three.js** para la escena: cámara ortográfica para la maqueta y en perspectiva para la primera persona, colisiones simples con los muebles y sombras calculadas una sola vez.
- **Rendimiento:** dibuja solo cuando algo cambia (en reposo no usa la GPU), une las piezas quietas para hacer pocas llamadas de dibujo y baja la resolución mientras la cámara se mueve.
- La página de inicio no carga nada de 3D (unos 55 kB comprimidos). El cuarto y Three.js se descargan recién al entrar, con `@defer`, y la escena se libera al volver al inicio.
- El cuarto vive en `#cuarto`, así que se puede compartir el link directo y el botón atrás del navegador vuelve al inicio.
- Si el navegador no soporta WebGL, el contenido sigue disponible desde la barra de secciones.

## Estructura

```text
src/app/
├── datos/secciones.ts       # Todo el contenido en español (secciones.en.ts tiene el inglés)
├── datos/preferencias.ts    # Idioma y tema elegidos, guardados entre visitas
├── escena/cuarto-escena.ts  # La escena 3D en Three.js, independiente de Angular
├── escena/escena.ts         # Componente que monta la escena y las etiquetas flotantes
├── panel/panel.ts           # Modal con el contenido de cada sección
├── inicio/inicio.ts         # Página de inicio, sin 3D
├── inicio/movimiento.ts     # Aparición al hacer scroll, contadores y tarjetas que reaccionan al mouse
├── cuarto/cuarto.ts         # Vista del cuarto: escena, navegación y modal
└── app.ts                   # Elige entre el inicio y el cuarto, que se carga diferido
```

## Correrlo en local

```bash
npm install
npm start
```

## Publicarlo

El workflow `.github/workflows/deploy.yml` compila y publica en GitHub Pages en cada push a `main`.
En el repo, andá a Settings > Pages y en "Source" elegí **GitHub Actions**.

## Cambiar la foto

Guardá tu foto como `public/assets/foto.jpg` (cuadrada o vertical). Aparece sola en el cuadro del cuarto y en el panel "Sobre mí".
