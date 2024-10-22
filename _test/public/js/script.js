const BUTTONS = document.querySelectorAll('.nav-link');
const MENU_PAGE = document.querySelector('.menu-page');
const DETAILS_PAGE = document.querySelector('.details-page');
const BACK_BUTTON = document.querySelector('.back-button');
const SIDE_BAR = document.getElementById('sidebar');
const TOGGLE_BTN = document.getElementById('toggleBtn');

let currentModelID;

function showElement(el) {
    el.style.display = 'flex';
    el.style.visibility = 'visible';
}

function hideElement(el) {
    el.style.visibility = 'hidden';
    el.style.display = 'none'
}

function startContent(el) {
    //add three js configs here
    el.innerHTML = `<h1>Details for ${currentModelID}</h1>`
}

function toggleSidebar() {
    SIDE_BAR.classList.toggle('expanded');
    TOGGLE_BTN.classList.toggle('expanded');

    // Change the icon depending on the state
    if (SIDE_BAR.classList.contains('expanded')) {
        TOGGLE_BTN.innerHTML = '&#9664;'; // Left arrow
    } else {
        TOGGLE_BTN.innerHTML = '&#9654;'; // Right arrow
    }
}


BUTTONS.forEach(link => {
    link.addEventListener('click', function (e) {
        currentModelID = link.getAttribute('data-id')
        e.preventDefault();

        MENU_PAGE.style.animation = 'slideDownFadeOut 0.2s forwards';
        setTimeout(() => {
            hideElement(MENU_PAGE);
            showElement(BACK_BUTTON);
            BACK_BUTTON.style.animation = 'slideUpFadeIn 0.2s forwards';
            showElement(DETAILS_PAGE);
            DETAILS_PAGE.style.animation = 'slideUpFadeIn 0.2s forwards';
            startContent(DETAILS_PAGE)
        }, 200);
        
    });
});

BACK_BUTTON.addEventListener('click', function () {
    DETAILS_PAGE.style.animation = 'slideDownFadeOut 0.2s forwards';
    BACK_BUTTON.style.animation = 'slideDownFadeOut 0.2s forwards';
    setTimeout(() => {
        hideElement(DETAILS_PAGE);
        hideElement(BACK_BUTTON);
        showElement(MENU_PAGE);
        MENU_PAGE.style.animation = 'slideUpFadeIn 0.2s forwards';
    }, 200);
});