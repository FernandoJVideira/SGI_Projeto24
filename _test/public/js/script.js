import { startRenderer, setModel, animate } from "./threejs.js";

const BUTTONS = document.querySelectorAll(".nav-link");
const MENU_PAGE = document.querySelector(".menu-page");
const DETAILS_PAGE = document.querySelector(".details-page");
const BACK_BUTTON = document.querySelector(".back-button");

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
  startRenderer(canvas);
  setModel(currentModelID, animate);
}

BUTTONS.forEach((link) => {
  link.addEventListener("click", function (e) {
    currentModelID = link.getAttribute("data-id");
    e.preventDefault();

    MENU_PAGE.style.animation = "slideDownFadeOut 0.2s forwards";
    setTimeout(() => {
      hideElement(MENU_PAGE);
      showElement(BACK_BUTTON);
      BACK_BUTTON.style.animation = "slideUpFadeIn 0.2s forwards";
      showElement(DETAILS_PAGE);
      DETAILS_PAGE.style.animation = "slideUpFadeIn 0.2s forwards";
      renderContent(DETAILS_PAGE);
    }, 200);
  });
});

BACK_BUTTON.addEventListener("click", function () {
  DETAILS_PAGE.style.animation = "slideDownFadeOut 0.2s forwards";
  BACK_BUTTON.style.animation = "slideDownFadeOut 0.2s forwards";
  setTimeout(() => {
    hideElement(MENU_PAGE);
    showElement(BACK_BUTTON);
    BACK_BUTTON.style.animation = "slideUpFadeIn 0.2s forwards";
    showElement(DETAILS_PAGE);
    DETAILS_PAGE.style.animation = "slideUpFadeIn 0.2s forwards";
    startContent(DETAILS_PAGE);
  }, 200);
});

BACK_BUTTON.addEventListener("click", function () {
  DETAILS_PAGE.style.animation = "slideDownFadeOut 0.2s forwards";
  BACK_BUTTON.style.animation = "slideDownFadeOut 0.2s forwards";
  setTimeout(() => {
    hideElement(DETAILS_PAGE);
    hideElement(BACK_BUTTON);
    showElement(MENU_PAGE);
    MENU_PAGE.style.animation = "slideUpFadeIn 0.2s forwards";
  }, 200);
});
