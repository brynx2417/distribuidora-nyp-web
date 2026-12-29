<?php
session_start();
header("Content-Type: application/json; charset=utf-8");

require_once __DIR__ . "/../config/conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["ok" => false, "mensaje" => "Método no permitido"]);
    exit;
}

$usuario  = trim($_POST["usuario"] ?? "");
$password = $_POST["password"] ?? "";

if ($usuario === "" || $password === "") {
    echo json_encode(["ok" => false, "mensaje" => "Completa tu usuario y contraseña."]);
    exit;
}

$stmt = $conexion->prepare("SELECT id, nombre, usuario, password_hash, rol, estado FROM usuarios WHERE usuario = ? LIMIT 1");
$stmt->bind_param("s", $usuario);
$stmt->execute();
$resultado = $stmt->get_result();

if (!$fila = $resultado->fetch_assoc()) {
    echo json_encode(["ok" => false, "mensaje" => "Usuario o contraseña incorrectos."]);
    exit;
}

if ($fila["estado"] !== "activo") {
    echo json_encode(["ok" => false, "mensaje" => "Tu cuenta está desactivada. Contacta al administrador."]);
    exit;
}

if (!password_verify($password, $fila["password_hash"])) {
    echo json_encode(["ok" => false, "mensaje" => "Usuario o contraseña incorrectos."]);
    exit;
}

$_SESSION["usuario_id"] = (int)$fila["id"];
$_SESSION["nombre"]     = $fila["nombre"];
$_SESSION["usuario"]    = $fila["usuario"];
$_SESSION["rol"]        = $fila["rol"];

$destino = ($fila["rol"] === "admin") ? "admin/dashboard.php" : "vendedor/pedidos.php";

echo json_encode([
    "ok" => true,
    "rol" => $fila["rol"],
    "redirect" => $destino
]);
