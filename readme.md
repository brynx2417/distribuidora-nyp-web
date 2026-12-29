# Distribuidora NyP — Sistema Web y Base de Datos

Aplicación web académica desarrollada con PHP y MySQL (entorno local XAMPP), orientada a la gestión de catálogo, acceso de usuarios y módulos diferenciados (`admin` y `vendedor`).

## Tecnologías utilizadas
- Frontend: HTML5, CSS3, JavaScript
- Backend: PHP
- Base de datos: MySQL / MariaDB (`distribuidora_nyp`)
- Entorno local: XAMPP

## Estructura principal
- `index.php` / `login.php`: acceso y vista principal
- `api/auth_login.php`: autenticación
- `config/conexion.php`: conexión a base de datos (puerto local configurable)
- `database/`: scripts / estructura de base de datos
- `admin/` y `vendedor/`: módulos por rol

## Nota
Proyecto académico/en desarrollo. No incluye credenciales de producción; requiere configurar la base de datos local antes de ejecutar.
