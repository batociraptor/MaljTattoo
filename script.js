// Burger meni
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (burger && navLinks) {

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-active');
    });
  });
}


// Prijevodi
import { translations } from './translations.js';

const langDropdown = document.querySelector('.language-dropdown');
const langBtn = langDropdown?.querySelector('.lang-btn');
const langMenu = langDropdown?.querySelector('.lang-menu');
const currentFlag = document.getElementById('current-lang-flag');

if (langBtn && langMenu) {

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    langDropdown.classList.remove('open');
  });

  langMenu.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      setLanguage(selectedLang);
      localStorage.setItem('selectedLanguage', selectedLang);
      currentFlag.src = `/assets/icons/${selectedLang}.svg`;
      langDropdown.classList.remove('open');
    });
  });
}

function setLanguage(lang) {
  // 🔵 prevođenje textContent-a
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // 🔵 prevođenje placeholdera
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  let initialLang = 'hr';

  const savedLang = localStorage.getItem('selectedLanguage');
  if (savedLang) {
    initialLang = savedLang;
  } else {
    const userLang = navigator.language || navigator.userLanguage;
    if (!userLang.startsWith('hr')) {
      initialLang = 'en';
    }
  }

  setLanguage(initialLang);

  if (currentFlag) {
    currentFlag.src = `/assets/icons/${initialLang}.svg`;
  }
});



// Carousel
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.carousel-arrow.prev');
const nextBtn = document.querySelector('.carousel-arrow.next');
let currentIndex = 0;
const intervalTime =4000;
let carouselInterval;

function setSlideImages() {
  const isMobile = window.innerWidth <= 768;
  slides.forEach(slide => {
    const img = isMobile ? slide.dataset.mobile : slide.dataset.desktop;
    slide.style.backgroundImage = `url(${img})`;
  });
}

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
  currentIndex = index;
}

function nextSlide() {
  showSlide((currentIndex + 1) % slides.length);
}

function prevSlide() {
  showSlide((currentIndex - 1 + slides.length) % slides.length);
}

function startAutoplay() {
  carouselInterval = setInterval(nextSlide, intervalTime);
}

function stopAutoplay() {
  clearInterval(carouselInterval);
}

setSlideImages();
showSlide(0);
startAutoplay();
window.addEventListener('resize', setSlideImages);

nextBtn.addEventListener('click', () => {
  stopAutoplay();
  nextSlide();
  startAutoplay();
});

prevBtn.addEventListener('click', () => {
  stopAutoplay();
  prevSlide();
  startAutoplay();
});

const carousel = document.querySelector('.carousel');
const header = document.querySelector('header');

function setCarouselHeight() {
  const headerHeight = header.offsetHeight;
  const windowHeight = window.innerHeight;
  carousel.style.height = `${windowHeight - headerHeight}px`;
}

setCarouselHeight();
window.addEventListener('resize', setCarouselHeight);


//Scroll
document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault(); // spriječi instant jump

    const targetId = this.getAttribute('href').substring(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    const headerOffset = document.querySelector('header').offsetHeight; 
    const elementPosition = targetEl.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  });
});


//Lightbox
const merchItems = document.querySelectorAll('.merch-item');
const lightbox = document.getElementById('lightbox');

if (lightbox && merchItems.length > 0) {

  const lightboxImg = lightbox.querySelector('.lightbox-image');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const prevBtnLb = lightbox.querySelector('.lightbox-prev');
  const nextBtnLb = lightbox.querySelector('.lightbox-next');

  let currentImages = [];
  let currentIndexImg = 0;

  merchItems.forEach(item => {
    item.addEventListener('click', () => {
      currentImages = JSON.parse(item.getAttribute('data-images'));
      currentIndexImg = 0;
      showLightboxImage();
      lightbox.classList.add('open');
    });
  });

  function showLightboxImage() {
    if (currentImages.length > 0) {
      lightboxImg.src = currentImages[currentIndexImg];
    }
  }

  lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));

  prevBtnLb.addEventListener('click', () => {
    currentIndexImg = (currentIndexImg - 1 + currentImages.length) % currentImages.length;
    showLightboxImage();
  });

  nextBtnLb.addEventListener('click', () => {
    currentIndexImg = (currentIndexImg + 1) % currentImages.length;
    showLightboxImage();
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

}


//Automatski scroll s artist pagea
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const sectionId = params.get('section');
  if (sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    }
  }
});


//Email
emailjs.init("xReHkcf9XJxls0zt3"); 

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  let currentLang = localStorage.getItem('selectedLanguage') || (navigator.language.startsWith('hr') ? 'hr' : 'en');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      emailjs.sendForm('service_ay23pph', 'template_lx11ha8', this)
        .then(() => {
          status.textContent = translations[currentLang]?.successMessage || "Message sent successfully!";
          status.style.color = "green";
          form.reset();
        })
        .catch((err) => {
          console.error(err);
          status.textContent = translations[currentLang]?.errorMessage || "An error occurred. Please try again later.";
          status.style.color = "red";
        });
    });
  }

  const langDropdown = document.querySelector('.language-dropdown');
  const langBtn = langDropdown?.querySelector('.lang-btn');
  const langMenu = langDropdown?.querySelector('.lang-menu');

  if (langBtn && langMenu) {
    langMenu.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentLang = btn.getAttribute('data-lang');
        localStorage.setItem('selectedLanguage', currentLang);
      });
    });
  }
});

//scroll logo
const logoLink = document.querySelector('.nav-left .logo');

logoLink.addEventListener('click', function (e) {
  e.preventDefault(); 
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});