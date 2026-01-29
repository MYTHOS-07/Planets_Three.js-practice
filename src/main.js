import "./style.css";

// Import Statements
import gsap from "gsap";
import * as THREE from "three";
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

// Create scene
const scene = new THREE.Scene();

// Create camera
const camera = new THREE.PerspectiveCamera(
  25,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 9;
scene.add(camera);

// Create renderer
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#canvas"),
  antialias: true,
});

// Limit pixel ratio so it doesn't get too heavy on very dense screens
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

// HDRI lighting
const rgbeLoader = new RGBELoader();
rgbeLoader.load(
  "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/moonlit_golf_1k.hdr",
  (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = texture;
  }
);

// Planet Geometry creations
const radius = 1.3;
const segments = 64;
const orbitRadius = 4.5;
const textures = [
  "./csilla/map.png",
  "./earth/map.jpg",
  "./venus/map.jpg",
  "./volcanic/map.png",
];

// Cloud texture paths for csilla, earth, volcanic (venus does not have clouds here)
const cloudTextures = [
  "./csilla/cloud.png",
  "./earth/cloud.jpg",
  null,
  "./volcanic/cloud.png",
];

const spheres = new THREE.Group();

// Load a stars texture 
const starTexture = new THREE.TextureLoader().load("./stars.jpg");
starTexture.colorSpace = THREE.SRGBColorSpace;
const starGeometry = new THREE.SphereGeometry(50, 64, 64);
const starMaterial = new THREE.MeshStandardMaterial({
  map: starTexture,
  transparent: true,
  opacity: 0.4,
  side: THREE.BackSide, // loads the sphere texture inside the big sphere
});

const starSphere = new THREE.Mesh(starGeometry, starMaterial);
scene.add(starSphere);

const sphereMesh = [];
const cloudMesh = [];

for (let i = 0; i < 4; i++) {
  // Load a texture and apply it to the material as a map
  const textureLoader = new THREE.TextureLoader();
  const texture = textureLoader.load(textures[i]);
  texture.colorSpace = THREE.SRGBColorSpace;

  // Sphere geometry with map material
  const geometry = new THREE.SphereGeometry(radius, segments, segments);
  const material = new THREE.MeshStandardMaterial({ map: texture });
  const sphere = new THREE.Mesh(geometry, material);

  sphereMesh.push(sphere);

  // Angle of each element
  const angle = (i / 4) * (Math.PI * 2);

  // Place 4 spheres evenly on a circle so all are visible
  sphere.position.x = orbitRadius * Math.cos(angle);
  sphere.position.z = orbitRadius * Math.sin(angle);

  // Add clouds for csilla, earth, volcanic planets
  if (cloudTextures[i]) {
    const cloudsTexture = textureLoader.load(cloudTextures[i]);
    cloudsTexture.colorSpace = THREE.SRGBColorSpace;
    const cloudsMaterial = new THREE.MeshStandardMaterial({
      map: cloudsTexture,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    // Slightly bigger than planet's radius for clouds
    const cloudsGeometry = new THREE.SphereGeometry(radius + 0.03, segments, segments);
    const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);

    // Position clouds at the same location as their planet
    clouds.position.copy(sphere.position);

    // Store mesh reference for animation
    cloudMesh.push({ mesh: clouds, index: i });
    spheres.add(clouds);
  }

  spheres.add(sphere);
}

spheres.rotation.x = 0.1;
spheres.position.y = -0.8;
scene.add(spheres);

// Handle resize
function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

window.addEventListener("resize", onWindowResize);

// Wheel scroll Throttling 
let isWaiting = false; // True if we are waiting before allowing another event
let scrollCount = 0;

function handleWheel(event) {
  if (!isWaiting) {
    // Detect scroll direction: up = positive, down = negative
    const isUp = event.deltaY < 0;
    const directionMultiplier = isUp ? 1 : -1; // up --> -, down --> +
    scrollCount = (scrollCount + (isUp ? 1 : -1) + 4) % 4; // wrap scrollCount 0-3 in both directions

    // Target headings and move them up or down
    const headings = document.querySelectorAll(".headings");
    gsap.to(headings, {
      duration: 1,
      y: `${(scrollCount) * -100}%`,
      ease: "power2.inOut",
    });

    // Rotate spheres in correct direction
    gsap.to(spheres.rotation, {
      duration: 1,
      y: "-=" + (directionMultiplier * Math.PI / 2),
      ease: "expo.easeInOut",
    });

    isWaiting = true;
    setTimeout(() => {
      isWaiting = false;
    }, 2000);
  }
}


window.addEventListener("wheel", handleWheel);

// clock for rotation control
const clock = new THREE.Clock();

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  for (let i = 0; i < sphereMesh.length; i++) {
    const sphere = sphereMesh[i];
    sphere.rotation.y = clock.getElapsedTime() * 0.03;
  }

  // Animate clouds on csilla, earth, volcanic
  for (let i = 0; i < cloudMesh.length; i++) {
    // Give clouds a slight rotation against planet
    const { mesh, index } = cloudMesh[i];
    mesh.rotation.y = clock.getElapsedTime() * 0.045;
  }

  renderer.render(scene, camera);
}

animate();
