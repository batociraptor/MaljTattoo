<!DOCTYPE html>
<html lang="hr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Tomislav Maljevac</title>
  <link rel="stylesheet" href="artist.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
</head>
<body>

<!-- Header -->
<header>
  <nav class="navbar">

    <!-- Logo -->
    <div class="nav-left">
      <a class="logo" href="../index.html">
        <img src="../assets/icons/logo.png" alt="Logo">
      </a>
    </div>

    <!-- Navigacija u sredini -->
    <div class="nav-center">
        <ul class="nav-links">
            <li><a href="../index.html?section=about" data-i18n="about">O nama</a></li>
            <li><a href="../index.html?section=artists" data-i18n="artists">Artisti</a></li>
            <li><a href="../index.html?section=merch" data-i18n="merch">Merch</a></li>
            <li><a href="../index.html?section=contact" data-i18n="contact">Kontakt</a></li>
        </ul>
    </div>

    <!-- Ikone desno -->
    <div class="nav-right">

        <!-- Socijalne -->
        <a href="https://www.instagram.com/maljtattoo?igsh=MTV5M2ZicjEyZXBlZg==" target="_blank" class="social-icon">
            <i class="fab fa-instagram"></i>
        </a>

        <!-- Jezik -->
        <div class="language-dropdown">

            <!-- Trenutni jezik -->
            <button class="lang-btn">
                <img id="current-lang-flag" src="../assets/icons/hr.svg" alt="HR">
            </button>
    
            <!-- Padajući izbornik -->
            <div class="lang-menu">
                <button data-lang="hr"><img src="../assets/icons/hr.svg" alt="HR"></button>
                <button data-lang="en"><img src="../assets/icons/en.svg" alt="EN"></button>
            </div>

        </div>

      <!-- Burger za mobilnu verziju -->
      <div class="burger">
        <div></div>
        <div></div>
        <div></div>
      </div>

    </div>
  </nav>
</header>

<!-- Artist Hero Sekcija -->
<section class="artist-hero">
  <div class="artist-hero-image">
    <img src="../assets/images-artists/t1.jpg" alt="Tomislav Maljevac">
  </div>
  <div class="artist-hero-info">
    <h1>Tomislav Maljevac</h1>
    <p data-i18n="tomislav_page"></p>
    <p data-i18n="tomislav_page_2"></p>

    <div class="artist-socials">
      <a href="https://www.instagram.com/tomislavmaljevac/?igsh=YzdjY3JwOWdtY3hp#" target="_blank"><i class="fab fa-instagram"></i></a>
    </div>
  </div>
</section>

<!-- Nagrade Sekcija -->
<section class="artist-awards">
  <h2 data-i18n="awards"></h2>
  <div class="awards-list">
    <div class="award-item">
      <div class="award-info">
        <img src="../assets/icons/medal3.png" alt="Medal Icon">
        <p>Best of Realism – Zagreb Tattoo Show 2025</p>
      </div>

      <!-- Gumb za prikaz slike -->
      <button class="show-image-btn" data-i18n="award_btn"></button>

      <!-- Modal -->
      <div class="modal">
        <span class="close">&times;</span>
        <img class="modal-content" src="../assets/awards/ta1.jpg" alt="Award Photo">
      </div>
    </div>
  </div>
</section>

<!-- Galerija Sekcija -->
<section class="artist-gallery">
  <h2 data-i18n="gallery"></h2>
  <div class="gallery-grid">
    <?php
    $folder = '../assets/portfolio-tomislav/';
    $images = glob($folder . '*.{jpg,jpeg,png,gif}', GLOB_BRACE);

    foreach ($images as $index => $image) {
        $alt = 'Rad ' . ($index + 1);
        echo '<img src="' . $image . '" alt="' . $alt . '">';
    }
    ?>
  </div>
</section>

<!-- Lightbox -->
<div id="artist-lightbox" class="artist-lightbox">
  <span class="artist-lightbox-close">&times;</span>
  <img class="artist-lightbox-img" src="" alt="Slika">
  <a class="artist-lightbox-prev">&#10094;</a>
  <a class="artist-lightbox-next">&#10095;</a>
</div>

<!-- Footer -->
<footer class="footer">

  <div class="footer-links">
      <a href="faq.html">FAQ</a>
      <a href="aftercare.html">AFTERCARE</a>
  </div>

  <div class="footer-bottom">
    <p>&copy; 2025 MALJ TATTOO. Sva prava pridržana.</p>
  </div>

</footer>

<script type="module" src="../script.js"></script>
<script src="artist-lightbox.js"></script>


</div>
</body>
</html>
