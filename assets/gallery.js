var gallery = document.querySelector('.gallery');
const dialog = document.querySelector("dialog");
const spotlightImage = dialog.querySelector('img');

function onClick(event) {
  if (event.target === dialog) {
    dialog.close();
  }
}

dialog.addEventListener("click", onClick);

gallery.addEventListener('click', (event) => {
    const thumb = event.target.closest('img')
    if (!thumb) return;
    const filename = thumb.getAttribute('data-name');
    if (!filename) return;
    dialog.showModal();
    spotlightImage.src = `/assets/photos/${filename}`;
    spotlightImage.alt = thumb.alt
})
