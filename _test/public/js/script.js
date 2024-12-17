import { startRenderer, setModel, animate, stopRenderer } from "./threejs.js";

const BUTTONS = document.querySelectorAll(".model-link");
const MENU_PAGE = document.querySelector(".menu-page");
const DETAILS_PAGE = document.querySelector(".details-page");
const PAGES_DIV = document.querySelector(".pages-div");

let currentModelID;

function showElement(el) {
  el.style.display = "flex";
  el.style.visibility = "visible";
}

function hideElement(el) {
  el.style.visibility = "hidden";
  el.style.display = "none";
}

function renderContent(el) {
  const canvas = el.querySelector("canvas");
  startRenderer(canvas, PAGES_DIV.clientHeight);
  setModel(currentModelID, animate);
}

BUTTONS.forEach((link) => {
  link.addEventListener("click", function () {
    currentModelID = link.getAttribute("data-id");

    MENU_PAGE.style.animation = "slideDownFadeOut 0.2s forwards";
    setTimeout(() => {
      PAGES_DIV.removeAttribute('id')
      renderContent(DETAILS_PAGE);
      hideElement(MENU_PAGE);
      showElement(BACK_BUTTON);
      BACK_BUTTON.style.animation = "slideUpFadeIn 0.2s forwards";
      showElement(DETAILS_PAGE);
      DETAILS_PAGE.style.animation = "slideUpFadeIn 0.2s forwards";
    }, 200);
  });
});
