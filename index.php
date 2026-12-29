<?php
session_start();

if (isset($_SESSION["usuario_id"]) && isset($_SESSION["rol"])) {
    if ($_SESSION["rol"] === "admin") {
        header("Location: admin/dashboard.php");
        exit;
    } elseif ($_SESSION["rol"] === "vendedor") {
        header("Location: vendedor/pedidos.php");
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Distribuidora NyP</title>
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body class="theme-cerdena">

  <section class="parallax-hero" id="hero-section">
    <div class="parallax-bg" id="parallax-bg"></div>
    <div class="parallax-overlay"></div>

    <div class="hero-content">
      <div class="hero-text-box" data-speed="2">
        <span class="hero-badge">DISTRIBUIDORA NyP</span>
        <h1 class="hero-title">Sabor que abraza</h1>
        <p class="hero-subtitle">Calidad y frescura en cada producto para tu hogar y negocio. Descubre nuestras marcas exclusivas.</p>
        <a href="login.php" class="hero-cta-btn" id="btn-login" style="text-decoration: none;">
          Iniciar Sesión <i class="fa-solid fa-right-to-bracket"></i>
        </a>
      </div>

      <div class="hero-image-box">
        <img src="assets/IMG/portada1.jpg" alt="Producto 1" class="hero-float-img img-top">
        <img src="assets/IMG/portada3.jpg" alt="Producto 2" class="hero-float-img img-right">
        <img src="assets/IMG/portada2.jpg" alt="Producto 3" class="hero-float-img img-bottom">
      </div>
    </div>
  </section>

  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
  <script>
    $(document).ready(function() {
      $(".hero-text-box").fadeIn(1400);
      $(".hero-image-box").show();
      $(".hero-float-img").hide();
      $(".img-top").delay(250).fadeIn(1400);
      $(".img-right").delay(600).fadeIn(1400);
      $(".img-bottom").delay(950).fadeIn(1400);

      $(window).on("scroll", function() {
        let scrollTop = $(this).scrollTop();
        let heroHeight = $("#hero-section").outerHeight();
        if (scrollTop <= heroHeight) {
          $("#parallax-bg").css("transform", "translateY(" + (scrollTop * 0.45) + "px)");
          $(".hero-content").css("opacity", 1 - (scrollTop / (heroHeight * 0.9)));
        }
      });

      $("#hero-section").on("mousemove", function(e) {
        if (window.innerWidth <= 768) return;
        let width = $(this).width();
        let height = $(this).height();
        let moveX = (e.pageX - width / 2) / 45;
        let moveY = (e.pageY - height / 2) / 45;

        $(".hero-text-box").css("transform", `translate(${moveX}px, ${moveY}px)`);
        $(".img-top").css("transform", `translate(${-moveX * 1.1}px, ${-moveY * 1.1}px)`);
        $(".img-right").css("transform", `translate(${-moveX * 1.6}px, ${-moveY * 1.6}px)`);
        $(".img-bottom").css("transform", `translate(${-moveX * 0.9}px, ${-moveY * 0.9}px)`);
      });
    });
  </script>
</body>
</html>
