## Planets - Three.js Scroll Showcase
A small Three.js scene that displays four textured planets inside a star sphere. Scroll the mouse wheel to rotate the planets and cycle the title text.

![Planets - Three.js Scroll Showcase](https://res.cloudinary.com/dcjobwnp5/image/upload/v1771085176/image_12_pb2gtm.png)

### What this project does
- Renders four planets with texture maps and optional cloud layers.
- Adds HDRI environment lighting for realistic reflections.
- Uses GSAP for smooth scroll-driven transitions.
- Displays a starfield background inside a large sphere.

### Tech stack
- Vite (dev server and build)
- Three.js (3D scene, camera, renderer, textures)
- GSAP (scroll animation for headings and planet rotation)
- Tailwind CSS via CDN (layout and typography utility classes)

### Folder structure
- [index.html](index.html)
	- Layout for the page, headings, and the canvas.
	- Tailwind CDN is loaded here.
	- The script entry point is `src/main.js`.
- [src/main.js](src/main.js)
	- Scene setup, camera, renderer, lighting, textures, and animation loop.
	- Scroll wheel handler that rotates the planet group and moves headings.
- [src/style.css](src/style.css)
	- Global reset and custom `Bellina` font.
- public/
	- Textures for planets and clouds, the star texture, and fonts.

### How the code is organized

#### Scene and renderer
- Scene creation: `const scene = new THREE.Scene()` in [src/main.js](src/main.js).
- Camera: `THREE.PerspectiveCamera` with a fixed z position.
- Renderer: `THREE.WebGLRenderer` bound to the `#canvas` element from [index.html](index.html).

#### HDRI lighting
- `RGBELoader` loads a PolyHaven HDRI file and sets `scene.environment`.
- This enables image-based lighting for the planet materials.

#### Planet system
- Each planet uses a `SphereGeometry` with a `MeshStandardMaterial` and a texture map.
- Textures are in `public/` and listed in `textures` and `cloudTextures` arrays.
- The planets are placed around a circle (`orbitRadius`) so all are visible.

#### Clouds
- Cloud spheres are slightly larger than the planet radius.
- Clouds use transparent materials so they blend with the planet surface.

#### Starfield
- A large inward-facing sphere uses a star texture to create the background.

#### Scroll interaction
- `handleWheel` in [src/main.js](src/main.js) throttles scroll events.
- It updates the heading text position with GSAP and rotates the planet group.

#### Animation loop
- `requestAnimationFrame` renders at 60fps.
- Each planet and cloud layer rotates slowly for a living scene.

### Textures and assets
- `public/csilla/`, `public/earth/`, `public/venus/`, `public/volcanic/`
	- `map.*` for the planet surface and optional `cloud.*` for atmosphere.
- `public/stars.jpg` for the starfield sphere.
- `public/fonts/Bellina.ttf` for the heading font.

### Getting started
1. Install dependencies:

```bash
npm install
```

2. Run the dev server:
```bash
npm run dev
```
3. Build for production:

```bash
npm run build
```

![Planets - Three.js Scroll Showcase Demo](https://res.cloudinary.com/dcjobwnp5/image/upload/v1771085187/image_13_yip2sx.png)


### What you can learn from this project
- Set up a basic Three.js scene with Vite.
- Loading textures and HDRI environment maps.
- Creating reusable planet meshes with shared geometry settings.
- Building a simple orbit layout using polar coordinates.
- Adding atmospheric layers using transparent materials.
- Using GSAP for scroll-driven UI transitions.
- Managing resize events and pixel ratio for performance.

### Ideas to extend
- Add click or drag controls to spin planets.
- Display planet info cards on scroll.
- Swap HDRI lighting per planet for mood changes.
- Add bloom or post-processing effects.

