import { startRenderer, setModel, animate } from "./threejs.js";

export function toggleView(modelID) {
  if(!modelID){
    return;
  }

  console.log(modelID);

  const btn = document.querySelector(".btn-3d");
  const btnContent = btn.querySelector("p");
  const btnImage = btn.querySelector("img");
  const carousel = document.querySelector("#productImageCarousel");
  const drop = document.querySelector(`[data-id="animations"]`);
  const canvasContainer = document.querySelector(".canvas-container");

  if (btnImage.src.includes("3d.png")) {
    btnImage.src = "./public/imgs/2d.png";
    btnImage.alt = "2D";
    btnContent.innerHTML = `<img src="./public/imgs/2d.png" alt="2D" /> 2D`;
    carousel.style.display = "none";
    drop.style.display = "block";
    canvasContainer.style.display = "block";
    renderContent(modelID);
  } else {
    btnImage.src = "./public/imgs/3d.png";
    btnImage.alt = "3D";
    btnContent.innerHTML = `<img src="./public/imgs/3d.png" alt="3D" /> 3D`;
    carousel.style.display = "block";
    drop.style.display = "none";
    canvasContainer.style.display = "none";
  }
}

function renderContent(correntModelID) {
  const canvas = document.querySelector("canvas");
  startRenderer(canvas);
  setModel(correntModelID, animate);
}
