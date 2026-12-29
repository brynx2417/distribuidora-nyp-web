<?php
session_start();
if (isset($_SESSION["usuario_id"]) && isset($_SESSION["rol"])) {
    header("Location: " . ($_SESSION["rol"] === "admin" ? "admin/dashboard.php" : "vendedor/pedidos.php"));
    exit;
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Iniciar Sesión - Distribuidora NyP</title>
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Open Sans', sans-serif; }
    body {
      min-height: 100vh;
      background: linear-gradient(135deg, #1b1b1b 0%, #7f1515 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .login-card {
      background: #fff;
      width: 100%;
      max-width: 420px;
      border-radius: 14px;
      padding: 28px;
      box-shadow: 0 18px 40px rgba(0,0,0,0.35);
    }
    .brand-tag {
      display: inline-block;
      background: #d32f2f;
      color: #fff;
      font-size: 0.72rem;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 20px;
      letter-spacing: 1px;
      margin-bottom: 10px;
    }
    h1 { font-size: 1.55rem; color: #222; margin-bottom: 6px; }
    .subtitle { font-size: 0.88rem; color: #666; margin-bottom: 18px; }
    .role-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 18px;
    }
    .role-tab {
      padding: 10px;
      border: 1px solid #ddd;
      background: #f8f8f8;
      border-radius: 8px;
      font-weight: 700;
      font-size: 0.85rem;
      cursor: pointer;
      color: #444;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    .role-tab.active {
      background: #d32f2f;
      color: #fff;
      border-color: #d32f2f;
    }
    .form-group { margin-bottom: 14px; }
    label { display: block; font-size: 0.82rem; font-weight: 700; color: #333; margin-bottom: 5px; }
    input {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #ccc;
      border-radius: 8px;
      font-size: 0.92rem;
    }
    .btn-submit {
      width: 100%;
      background: #d32f2f;
      color: #fff;
      border: none;
      padding: 12px;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 800;
      cursor: pointer;
      margin-top: 6px;
    }
    .btn-submit:hover { background: #b71c1c; }
    .msg-error {
      background: #fdecea;
      color: #b71c1c;
      border: 1px solid #f5c6cb;
      padding: 10px;
      border-radius: 8px;
      font-size: 0.85rem;
      margin-bottom: 12px;
      display: none;
    }
    .back-link {
      display: inline-block;
      margin-top: 16px;
      font-size: 0.83rem;
      color: #555;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="login-card">
    <span class="brand-tag">DISTRIBUIDORA NyP</span>
    <h1>Iniciar Sesión</h1>
    <p class="subtitle" id="role-desc">Ingresa con tu cuenta de Administrador.</p>

    <div class="role-tabs">
      <button type="button" class="role-tab active" data-role="admin">
        <i class="fa-solid fa-user-shield"></i> Administrador
      </button>
      <button type="button" class="role-tab" data-role="vendedor">
        <i class="fa-solid fa-user-tie"></i> Vendedor
      </button>
    </div>

    <div class="msg-error" id="login-error"></div>

    <form id="login-form">
      <input type="hidden" id="rol-seleccionado" value="admin">
      <div class="form-group">
        <label for="usuario">Usuario</label>
        <input type="text" id="usuario" name="usuario" required autocomplete="username" placeholder="Ej. admin">
      </div>
      <div class="form-group">
        <label for="password">Contraseña</label>
        <input type="password" id="password" name="password" required autocomplete="current-password" placeholder="Tu contraseña">
      </div>
      <button type="submit" class="btn-submit">Entrar al Sistema</button>
    </form>

    <a href="index.php" class="back-link"><i class="fa-solid fa-arrow-left"></i> Volver a la portada</a>
  </div>

  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
  <script>
    $(document).ready(function() {
      $(".role-tab").on("click", function() {
        $(".role-tab").removeClass("active");
        $(this).addClass("active");
        const role = $(this).data("role");
        $("#rol-seleccionado").val(role);
        $("#role-desc").text(
          role === "admin"
            ? "Ingresa con tu cuenta de Administrador."
            : "Ingresa con tu cuenta de Vendedor asignada."
        );
      });

      $("#login-form").on("submit", function(e) {
        e.preventDefault();
        $("#login-error").hide();

        $.ajax({
          url: "api/auth_login.php",
          method: "POST",
          dataType: "json",
          data: {
            usuario: $("#usuario").val().trim(),
            password: $("#password").val()
          },
          success: function(res) {
            if (!res.ok) {
              $("#login-error").text(res.mensaje || "No se pudo iniciar sesión.").fadeIn(200);
              return;
            }
            const rolElegido = $("#rol-seleccionado").val();
            if (res.rol !== rolElegido) {
              $("#login-error")
                .text(`Esta cuenta pertenece a "${res.rol}". Cambia de pestaña o usa otra cuenta.`)
                .fadeIn(200);
              return;
            }
            window.location.href = res.redirect;
          },
          error: function() {
            $("#login-error").text("Error de comunicación con el servidor.").fadeIn(200);
          }
        });
      });
    });
  </script>
</body>
</html>
