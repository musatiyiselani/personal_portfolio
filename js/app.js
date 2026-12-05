/* --------------------------------------------------------------------------------
    Contact Button
   -------------------------------------------------------------------------------- */

const contactButtons = document.querySelectorAll('.contact-btn');

contactButtons.forEach((button) => {
    button.addEventListener('click', () => {
        window.location.href = 'contact.html';
    });
});
