import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js"; // importar componente especifica
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const LOADER = new GLTFLoader();
let renderer = new THREE.WebGLRenderer();
let controls;
let isAnimating;

const animMap = new Map();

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
camera.position.set(-0.09, 0.2, 1.16);
camera.rotation.set(11.74, -3.66, 0.76, "XYZ");

// add a floor
let geometry = new THREE.PlaneGeometry(10, 10, 10, 10);
let material = new THREE.MeshStandardMaterial({
  color: 0xffffff,
});

let plane = new THREE.Mesh(geometry, material);
plane.rotation.x = -(Math.PI / 2);
plane.position.y = 0;
plane.receiveShadow = true;
scene.add(plane);

// adicionar uma luz
let dirLight = new THREE.DirectionalLight(0xffffff, 10);
dirLight.position.set(5, 5, 5);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
dirLight.shadow.blurSamples = 25;
scene.add(dirLight);

let ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Renderizar e animar
let delta = 0; // tempo desde a última atualização
let clock = new THREE.Clock(); // componente que obtém o delta
let min_latency = 1 / 60; // tempo mínimo entre cada atualização

export function startRenderer(canvas) {
  isAnimating = true;
  renderer = new THREE.WebGLRenderer({ canvas: canvas });
  setRendererSize();
  renderer.setClearColor(0xffffff, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  controls = new OrbitControls(camera, renderer.domElement);
  controls.maxDistance = 2.0;
  controls.minDistance = 0.75;
  controls.maxPolarAngle = Math.PI;
  controls.minPolarAngle = -Math.PI;
}

function setRendererSize() {
  const parent = renderer.domElement.parentElement;
  renderer.setSize(parent.clientWidth, parent.clientHeight);
  camera.aspect = parent.clientWidth / parent.clientHeight;
  camera.updateProjectionMatrix();
}

export function setModel(model, callback) {
  LOADER.load(`./public/models/${model}/${model}.gltf`, (gltf) => {
    scene.add(gltf.scene);
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    fillAnimMap(model, gltf);

    if (callback) callback();
  });
}

export function animate() {
  if (isAnimating) {
    requestAnimationFrame(animate); // agendar animar para o próximo animation frame
    setRendererSize();
    delta += clock.getDelta(); // acumula tempo entre chamadas de getDelta
    if (delta < min_latency) return; // não exceder a taxa de atualização

    // mostrar...
    renderer.render(scene, camera);

    delta = delta % min_latency; // atualizar delta com o excedente
  }
}

function fillAnimMap(model, gltf) {
  switch (model) {
    case "cand":
      animMap.set(
        "animRotateAbajur",
        THREE.AnimationClip.findByName(gltf.animations, "AbajurJointAction.003")
      );
      animMap.set(
        "animTiltBase",
        THREE.AnimationClip.findByName(
          gltf.animations,
          "SupportJointAction.001"
        )
      );
      animMap.set(
        "animTiltAbajur",
        THREE.AnimationClip.findByName(
          gltf.animations,
          "ArmToAbajurJointAction.002"
        )
      );
      animMap.set(
        "animTiltShortArm",
        THREE.AnimationClip.findByName(gltf.animations, "ShortArmAction")
      );
      animMap.set(
        "animTiltLongArm",
        THREE.AnimationClip.findByName(gltf.animations, "LongArmAction")
      );
      break;
    case "armario":
      break;
    default:
      console.log("Modelo não encontrado");
  }
}