<?php
$host = "127.0.0.1";
$port = 3307;
$user = "root";
$pass = "";
$db   = "distribuidora_nyp";

$conexion = new mysqli($host, $user, $pass, $db, $port);

if ($conexion->connect_error) {
    http_response_code(500);
    die("Error de conexión a la base de datos: " . $conexion->connect_error);
}

$conexion->set_charset("utf8mb4");
