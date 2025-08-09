/* ===== Three.js Rakhi Animation ===== */
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 400, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, 400);
document.getElementById('rakhi-canvas').appendChild(renderer.domElement);

// Lights
scene.add(new THREE.AmbientLight(0xffd966, 0.6));
const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(5, 10, 7);
scene.add(pointLight);
const pointLight2 = new THREE.PointLight(0xffaa33, 0.8);
pointLight2.position.set(-5, -10, 5);
scene.add(pointLight2);

// Rakhi geometry
const geometry = new THREE.TorusKnotGeometry(1, 0.3, 150, 20);
const material = new THREE.MeshStandardMaterial({
  color: 0xffdd00,
  metalness: 0.6,
  roughness: 0.4
});
const rakhi = new THREE.Mesh(geometry, material);
scene.add(rakhi);

camera.position.z = 5;

function animate() {
  requestAnimationFrame(animate);
  rakhi.rotation.x += 0.01;
  rakhi.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();

/* ===== Sparkles Background ===== */
const sparklesCount = 40;
const sparklesContainer = document.getElementById('sparkles');
for (let i = 0; i < sparklesCount; i++) {
  const sparkle = document.createElement('div');
  sparkle.classList.add('sparkle');
  sparkle.style.left = Math.random() * 100 + 'vw';
  sparkle.style.top = Math.random() * 100 + 'vh';
  sparkle.style.animationDelay = (Math.random() * 3) + 's';
  sparklesContainer.appendChild(sparkle);
}

/* ===== Gallery ===== */
const photos = [
  'public/sister1.jpg',
  'public/sister2.jpg',
  'public/sister3.jpg',
  'public/sister4.jpg',
  'public/sister5.jpg'
];
const gallery = document.getElementById('gallery');
photos.forEach((src, idx) => {
  let img = document.createElement('img');
  img.src = src;
  img.alt = `Sisters Moment ${idx + 1}`;
  gallery.appendChild(img);
});

/* ===== Memory Wall ===== */
document.getElementById('memory-wall').innerHTML = `
  <h2>Memory Wall</h2>
  <ul>
    <li>The time we laughed and danced at family weddings 💃</li>
    <li>Our secret Rakhi rituals and delicious homemade sweets 🍬</li>
    <li>Heartfelt advice, midnight talks, endless laughter 🌙</li>
    <li>Forever grateful for your love and care ❤️</li>
  </ul>
`;

/* ===== Surprise Section ===== */
document.getElementById('surprise').innerHTML = `
  <h2>Rakhi Surprise</h2>
  <p>
    Click the gift to reveal your surprise:<br><br>
    <button onclick="alert('🎁 Happy Raksha Bandhan! Love you always ❤️')">Open Surprise</button>
  </p>
`;
