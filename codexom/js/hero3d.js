import * as THREE from 'three';

const canvas = document.getElementById('heroCanvas');
if (canvas) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 9);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // ---- Signature element: a wireframe "circuit core" —
  // an icosahedron edge-graph with pulsing node points at each vertex,
  // echoing a PCB / component-graph diagram rather than a generic globe.
  const group = new THREE.Group();
  scene.add(group);

  const coreGeo = new THREE.IcosahedronGeometry(3.2, 1);
  const edges = new THREE.EdgesGeometry(coreGeo);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x4fd8e8, transparent: true, opacity: 0.35 });
  const wireframe = new THREE.LineSegments(edges, lineMat);
  group.add(wireframe);

  // nodes at vertices
  const positions = coreGeo.attributes.position;
  const nodeGeo = new THREE.SphereGeometry(0.045, 8, 8);
  const nodeMatCyan = new THREE.MeshBasicMaterial({ color: 0x4fd8e8 });
  const nodeMatAmber = new THREE.MeshBasicMaterial({ color: 0xffb454 });
  const nodes = [];
  const seen = new Set();

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    const key = `${x.toFixed(2)}_${y.toFixed(2)}_${z.toFixed(2)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const mat = Math.random() > 0.82 ? nodeMatAmber : nodeMatCyan;
    const node = new THREE.Mesh(nodeGeo, mat);
    node.position.set(x, y, z);
    node.userData.baseScale = 1;
    node.userData.phase = Math.random() * Math.PI * 2;
    group.add(node);
    nodes.push(node);
  }

  // faint inner glow sphere
  const glowGeo = new THREE.IcosahedronGeometry(3.15, 1);
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x10182b, transparent: true, opacity: 0.5, side: THREE.BackSide });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  group.add(glow);

  // ambient particle field for depth
  const particleCount = 120;
  const particlePos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    particlePos[i * 3] = (Math.random() - 0.5) * 20;
    particlePos[i * 3 + 1] = (Math.random() - 0.5) * 20;
    particlePos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 4;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
  const particleMat = new THREE.PointsMaterial({ color: 0x223055, size: 0.03, transparent: true, opacity: 0.6 });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  group.position.set(2.4, 0, 0);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  });

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    group.position.x = w < 860 ? 0 : 2.4;
    group.scale.setScalar(w < 860 ? 0.7 : 1);
  }
  window.addEventListener('resize', resize);
  resize();

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!prefersReducedMotion) {
      group.rotation.y = t * 0.12;
      group.rotation.x = Math.sin(t * 0.2) * 0.15;

      // gentle parallax toward mouse
      group.rotation.y += mouseX * 0.3;
      group.rotation.x += mouseY * 0.15;

      nodes.forEach((node) => {
        const s = 1 + Math.sin(t * 1.6 + node.userData.phase) * 0.5;
        node.scale.setScalar(s);
      });

      particles.rotation.y = t * 0.01;
    }

    renderer.render(scene, camera);
  }
  animate();
}
