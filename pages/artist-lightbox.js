// Select gallery images
const galleryImages = document.querySelectorAll('.artist-gallery .gallery-grid img');

// Select lightbox elements
const lightbox = document.getElementById('artist-lightbox');
const lightboxImg = document.querySelector('.artist-lightbox-img');
const btnClose = document.querySelector('.artist-lightbox-close');
const btnNext = document.querySelector('.artist-lightbox-next');
const btnPrev = document.querySelector('.artist-lightbox-prev');

let currentIndex = 0;

// Open lightbox on image click
galleryImages.forEach((img, index) => {
  img.addEventListener('click', () => {
    currentIndex = index;
    showImage();
    lightbox.classList.add('open');
  });
});

// Show image function
function showImage() {
  lightboxImg.src = galleryImages[currentIndex].src;
}

// Navigation
btnNext.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  showImage();
});

btnPrev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  showImage();
});

// Close lightbox
btnClose.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});


////////
const buttons = document.querySelectorAll('.show-image-btn');

  buttons.forEach(button => {
    const modal = button.nextElementSibling;
    const modalImg = modal.querySelector('.modal-content');
    const closeBtn = modal.querySelector('.close');

    button.addEventListener('click', () => {
      modal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });

    // zatvori modal ako korisnik klikne izvan slike
    modal.addEventListener('click', (e) => {
      if(e.target === modal) {
        modal.style.display = 'none';
      }
    });
  });