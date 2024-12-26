import { startRenderer, setModel, animate, stopRenderer } from "./threejs.js";

const PAGES_DIV = document.querySelector(".pages-div");

let currentModelID;

function renderContent(el) {
  const canvas = el.querySelector("canvas");
  startRenderer(canvas, PAGES_DIV.clientHeight);
  setModel(currentModelID, animate);
}
