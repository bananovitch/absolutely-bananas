const gallery = document.querySelector('.gallery');
const dialog = document.querySelector("dialog");
const spotlightImage = dialog.querySelector('img');
const thumbs = Array.from(gallery.querySelectorAll('img[data-name]'));
const images = thumbs.map(t => ({ filename: t.dataset.name, alt: t.alt }));
let current = 0;


function show(index) {
  current = (index + images.length) % images.length;
  const { filename, alt } = images[current];
  spotlightImage.src = `/assets/photos/${filename}`;
  spotlightImage.alt = alt;
}

function handleModalClick(event) {
  if (event.target === dialog) {
    dialog.close();
  }
}

dialog.addEventListener("click", handleModalClick);

dialog.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current - 1);
  else if (e.key === 'ArrowRight') show(current + 1);
});


gallery.addEventListener('click', (event) => {
    const thumb = event.target.closest('img')
    if (!thumb) return;
    const currentImageIndex = thumbs.indexOf(thumb)
    show(currentImageIndex);
    current = currentImageIndex;
    dialog.showModal();
})


