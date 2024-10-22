import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js"; // importar componente especifica
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const loader = new GLTFLoader();
let renderer = new THREE.WebGLRenderer();
let controls;

// criar uma cena...
let scene = new THREE.Scene();
window.scene = scene; // tornar a cena acessível globalmente

// criar uma camara...
let camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.01,
  100
);
camera.position.z = 1;

// add a floor
let geometry = new THREE.PlaneGeometry(10, 10, 10, 10);
let material = new THREE.MeshStandardMaterial({
  color: 0x808080,
  side: THREE.DoubleSide,
});
let plane = new THREE.Mesh(geometry, material);
plane.rotation.x = Math.PI / 2;
plane.position.y = 0;
plane.receiveShadow = true;
scene.add(plane);

// adicionar uma luz
let dirLight = new THREE.DirectionalLight(0xffffff, 10);
dirLight.position.set(5, 5, 5);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
scene.add(dirLight);

let ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Renderizar e animar
let delta = 0; // tempo desde a última atualização
let clock = new THREE.Clock(); // componente que obtém o delta
let min_latency = 1 / 60; // tempo mínimo entre cada atualização

export function animate() {
  requestAnimationFrame(animate); // agendar animar para o próximo animation frame
  delta += clock.getDelta(); // acumula tempo entre chamadas de getDelta
  if (delta < min_latency) return; // não exceder a taxa de atualização

  // mostrar...
  renderer.render(scene, camera);

  delta = delta % min_latency; // atualizar delta com o excedente
}

export function setModel(model, callback) {
  loader.load(`./public/models/${model}/${model}.gltf`, (gltf) => {
    console.log(gltf);
    scene.add(gltf.scene);
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    if (callback) callback();
  });
}

export function startRenderer(canvas) {
  renderer = new THREE.WebGLRenderer({ canvas: canvas });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0xffffff, 1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  controls = new OrbitControls(camera, renderer.domElement);
}
