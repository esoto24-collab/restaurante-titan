<?php

class Controller
{
    public static function iniciarSesionSegura(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_set_cookie_params([
                'lifetime' => 0,
                'path' => '/',
                'httponly' => true,
                'samesite' => 'Lax',
            ]);
            ini_set('session.use_strict_mode', '1');
            session_start();
        }
    }

    public static function leerJson(): array
    {
        $contenido = file_get_contents('php://input');
        if ($contenido === false || trim($contenido) === '') {
            return [];
        }
        $decodificado = json_decode($contenido, true);
        return is_array($decodificado) ? $decodificado : [];
    }

    public static function responder(array $datos, int $codigo = 200): void
    {
        http_response_code($codigo);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($datos, JSON_UNESCAPED_UNICODE);
        exit;
    }

    public static function error(string $mensaje, int $codigo = 400, array $extra = []): void
    {
        self::responder(array_merge(['ok' => false, 'mensaje' => $mensaje], $extra), $codigo);
    }

    public static function requerirMetodo(array $metodos): string
    {
        $metodo = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
        if (!in_array($metodo, $metodos, true)) {
            self::error('Método HTTP no permitido.', 405);
        }
        return $metodo;
    }

    public static function usuarioActual(): ?array
    {
        self::iniciarSesionSegura();
        $usuario = $_SESSION['usuario'] ?? null;
        return is_array($usuario) ? $usuario : null;
    }

    public static function requerirSesion(): array
    {
        $usuario = self::usuarioActual();
        if (!$usuario) {
            self::error('Debes iniciar sesión para continuar.', 401);
        }
        return $usuario;
    }

    public static function requerirAdmin(): array
    {
        $usuario = self::requerirSesion();
        if (($usuario['rol'] ?? '') !== 'admin') {
            self::error('Acceso restringido: se requiere rol de administrador.', 403);
        }
        return $usuario;
    }
}
