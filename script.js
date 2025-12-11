const titre = document.querySelector('#message-input');
const titre2 = document.querySelector('#bouton4');
const txt = titre.textContent;

if (titre) {
  titre2.addEventListener('click', () => {
    if (txt.includes('abracadabra') && txt.length >= 7) {
      window.location.href = "1.html";
    } else {
      titre2.textContent = "non";
    }
  });
}