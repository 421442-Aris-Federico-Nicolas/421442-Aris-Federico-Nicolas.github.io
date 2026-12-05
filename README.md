# Portfolio de Federico Aris

Mi portfolio es un cuarto en 3D: el monitor muestra Pinatech, el póster es AulaQuest, la PC es mi stack, la biblioteca es mi formación y el celular es para contactarme.

Se puede ver como maqueta desde afuera o **entrar y recorrerlo en primera persona**:

- Arrastrá para mirar alrededor.
- Caminá con WASD (Shift para correr), girá con las flechas o Q/E, o hacé clic en el piso para ir hasta ahí. La ruedita también avanza.
- Tocá un objeto y la cámara se acerca a verlo mientras se abre su sección en un modal.

**En vivo:** https://aris-federico.github.io

## Tecnologías

- **Angular 21** con componentes standalone, signals y sin zone.js.
- **Three.js** para la escena: cámara ortográfica para la maqueta y en perspectiva para la primera persona, colisiones simples con los muebles y sombras calculadas una sola vez.
- **Rendimiento:** dibuja solo cuando algo cambia (en reposo no usa la GPU), une las piezas quietas para hacer pocas llamadas de dibujo y baja la resolución mientras la cámara se mueve.
- La escena se carga de forma diferida, así la primera pantalla pesa menos de 50 kB.
- Si el navegador no soporta WebGL, el contenido sigue disponible desde la barra de secciones.

## Estructura

```text
src/app/
├── datos/secciones.ts       # Todo el contenido del portfolio en un solo lugar
├── escena/cuarto-escena.ts  # La escena 3D en Three.js, independiente de Angular
├── escena/escena.ts         # Componente que monta la escena y las etiquetas flotantes
├── panel/panel.ts           # Panel con el contenido de cada sección
└── app.ts                   # Layout general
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
