import { startRenderer, setModel, animate } from "./threejs.js";

const BUTTONS = document.querySelectorAll(".nav-link");
const MENU_PAGE = document.querySelector(".menu-page");
const DETAILS_PAGE = document.querySelector(".details-page");
const BACK_BUTTON = document.querySelector(".back-button");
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
  link.addEventListener("click", function (e) {
    currentModelID = link.getAttribute("data-id");
    e.preventDefault();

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

BACK_BUTTON.addEventListener("click", function () {
  DETAILS_PAGE.style.animation = "slideDownFadeOut 0.2s forwards";
  PAGES_DIV.setAttribute('id', "showingMenu")
  setTimeout(() => {
    hideElement(DETAILS_PAGE);
    showElement(BACK_BUTTON);
    BACK_BUTTON.style.animation = "slideDownFadeOut 0.2s forwards";
    showElement(MENU_PAGE);
    MENU_PAGE.style.animation = "slideUpFadeIn 0.2s forwards";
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
