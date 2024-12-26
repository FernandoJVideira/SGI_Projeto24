import { startRenderer, setModel, animate } from "./threejs.js";

function toggleView(modelID) {
  const btn = document.querySelector(".btn-3d");
  const btnContent = btn.querySelector("p");
  const btnImage = btn.querySelector("img");
  const carousel = document.querySelector("#productImageCarousel");
  const canvasContainer = document.querySelector(".canvas-container");

  if (btnImage.src.includes("3d.png")) {
    // Switch to 2D mode
    btnImage.src = "./public/imgs/2d.png";
    btnImage.alt = "2D";
    btnContent.innerHTML = `<img src="./public/imgs/2d.png" alt="2D" /> 2D`;
    carousel.style.display = "none";
    canvasContainer.style.display = "block";
    renderContent("cand");
  } else {
    // Switch to 3D mode
    btnImage.src = "./public/imgs/3d.png";
    btnImage.alt = "3D";
    btnContent.innerHTML = `<img src="./public/imgs/3d.png" alt="3D" /> 3D`;
    carousel.style.display = "block";
    canvasContainer.style.display = "none";
  }
}

function renderContent(correntModelID) {
  const canvas = document.querySelector("canvas");
  startRenderer(canvas);
  setModel(correntModelID, animate);
}

// Initial state setup
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("#productImageCarousel");
  const canvasContainer = document.querySelector(".canvas-container");
  carousel.style.display = "block";
  canvasContainer.style.display = "none";
});

document.querySelector(".btn-3d").addEventListener("click", toggleView);
