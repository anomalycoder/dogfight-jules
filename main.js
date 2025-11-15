import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/jsm/controls/OrbitControls.js';

// Get the canvas element
const canvas = document.getElementById('game-canvas');

// Create the scene
const scene = new THREE.Scene();

// Create the camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 50, 50); // Set a higher and more distant starting position
camera.lookAt(0, 0, 0); // Look at the center of the scene

// Create the renderer
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

// Add camera controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // an animation loop is required when either damping or auto-rotation are enabled
controls.dampingFactor = 0.05;

// Create a ground plane
const planeGeometry = new THREE.PlaneGeometry(100, 100);
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x808080 }); // Gray color
const groundPlane = new THREE.Mesh(planeGeometry, planeMaterial);
groundPlane.rotation.x = -Math.PI / 2; // Rotate the plane to be horizontal
scene.add(groundPlane);

// Add building structures
const buildingMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc }); // Light gray color

for (let i = 0; i < 50; i++) {
    const height = Math.random() * 20 + 5; // Random height between 5 and 25
    const width = Math.random() * 5 + 2;   // Random width between 2 and 7
    const depth = Math.random() * 5 + 2;   // Random depth between 2 and 7

    const buildingGeometry = new THREE.BoxGeometry(width, height, depth);
    const building = new THREE.Mesh(buildingGeometry, buildingMaterial);

    // Position the buildings randomly on the plane
    building.position.x = Math.random() * 80 - 40; // Random x position between -40 and 40
    building.position.z = Math.random() * 80 - 40; // Random z position between -40 and 40
    building.position.y = height / 2; // Position the building on top of the ground plane

    scene.add(building);
}

// Add lighting
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5); // Reduce intensity
directionalLight.position.set(0, 10, 5); // Position the light above the scene
scene.add(directionalLight);

const ambientLight = new THREE.AmbientLight(0x404040); // Soft white light
scene.add(ambientLight);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    controls.update(); // only required if controls.enableDamping = true, or if controls.autoRotate = true

    renderer.render(scene, camera);
}

// Start the animation
animate();
