/* --------------------------------------------------------------------------------
    Contact Button
   -------------------------------------------------------------------------------- */

const contactButtons = document.querySelectorAll('.contact-btn');

contactButtons.forEach((button) => {
    button.addEventListener('click', () => {
        window.location.href = 'contact.html';
    });
});


const menuBtn = document.querySelector(".menu-icon");
const side = document.querySelector('.side');
// const nav = document.nav;

menuBtn.addEventListener('click', () => {
    // nav.style.display = "block";
    side.style.display = "flex";
});