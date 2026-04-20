/*==================== MENU SHOW & HIDDEN ====================*/

const navToggle = document.getElementById('nav-toggle');
navMenu = document.getElementById('nav-menu');



/*===== MENU TOGGLE =====*/
/* Validate if constant exists */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
    });
}