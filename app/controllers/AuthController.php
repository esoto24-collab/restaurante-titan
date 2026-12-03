<?php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../core/Validator.php';
require_once __DIR__ . '/../models/UsuarioModel.php';

class AuthController
{
    public static function sesion(): void
    {
        Controller::requerirMetodo(['GET']);
        $sesion = Controller::usuarioActual();
        if (!$sesion) {
            Controller::responder(['ok' => true, 'usuario' => null]);
        }

        $usuario = UsuarioModel::buscarPorId((int) $sesion['id']);
        if (!$usuario) {
            $_SESSION = [];
            session_destroy();
            Controller::responder(['ok' => true, 'usuario' => null]);
        }

        $_SESSION['usuario'] = $usuario;
        Controller::responder(['ok' => true, 'usuario' => $usuario]);
    }

    public static function registro(): void
    {
        Controller::requerirMetodo(['POST']);
        Controller::iniciarSesionSegura();
        $datos = Controller::leerJson();

        $nombre = Validator::limpiarTexto($datos['nombre'] ?? '');
        $correo = mb_strtolower(Validator::limpiarTexto($datos['correo'] ?? ''));
        $fechaNacimiento = Validator::limpiarTexto($datos['fechaNacimiento'] ?? '');
        $telefono = Validator::limpiarTexto($datos['telefono'] ?? '');
        $password = (string) ($datos['password'] ?? '');

        $errores = array_filter([
            Validator::validarNombre($nombre),
            Validator::validarCorreo($correo),
            Validator::validarFechaNacimiento($fechaNacimiento),
            Validator::validarTelefono($telefono),
            Validator::validarPassword($password),
        ]);

        if (!empty($errores)) {
            Controller::error(reset($errores), 422);
        }

        if (UsuarioModel::buscarPorCorreo($correo)) {
            Controller::error('Ya existe una cuenta registrada con ese correo.', 409);
        }

        $usuario = UsuarioModel::crear([
            'nombre' => $nombre,
            'correo' => $correo,
            'fechaNacimiento' => $fechaNacimiento,
            'telefono' => $telefono,
            'password' => $password,
        ]);

        session_regenerate_id(true);
        $_SESSION['usuario'] = $usuario;

        Controller::responder(['ok' => true, 'usuario' => $usuario], 201);
    }

    public static function login(): void
    {
        Controller::requerirMetodo(['POST']);
        Controller::iniciarSesionSegura();
        $datos = Controller::leerJson();

        $correo = mb_strtolower(Validator::limpiarTexto($datos['correo'] ?? ''));
        $password = (string) ($datos['password'] ?? '');

        if ($correo === '' || $password === '') {
            Controller::error('Debes ingresar correo y contraseña.', 422);
        }

        if ($msg = Validator::validarCorreo($correo)) {
            Controller::error($msg, 422);
        }

        $usuario = UsuarioModel::buscarPorCorreo($correo, true);
        if (!$usuario) {
            Controller::error('No existe una cuenta registrada con ese correo.', 401);
        }

        if (!password_verify($password, $usuario['password_hash'])) {
            Controller::error('La contraseña no es correcta.', 401);
        }

        unset($usuario['password_hash']);
        session_regenerate_id(true);
        $_SESSION['usuario'] = $usuario;

        Controller::responder(['ok' => true, 'usuario' => $usuario]);
    }

    public static function logout(): void
    {
        Controller::requerirMetodo(['POST']);
        Controller::iniciarSesionSegura();

        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(
                session_name(),
                '',
                time() - 42000,
                $params['path'],
                $params['domain'],
                $params['secure'],
                $params['httponly']
            );
        }
        session_destroy();

        Controller::responder(['ok' => true]);
    }

    public static function editarPerfil(): void
    {
        Controller::requerirMetodo(['PUT', 'POST']);
        $actual = Controller::requerirSesion();
        $datos = Controller::leerJson();

        $nombre = Validator::limpiarTexto($datos['nombre'] ?? '');
        $correo = mb_strtolower(Validator::limpiarTexto($datos['correo'] ?? ''));
        $fechaNacimiento = Validator::limpiarTexto($datos['fechaNacimiento'] ?? '');
        $telefono = Validator::limpiarTexto($datos['telefono'] ?? '');
        $password = (string) ($datos['password'] ?? '');

        $errores = array_filter([
            Validator::validarNombre($nombre),
            Validator::validarCorreo($correo),
            Validator::validarFechaNacimiento($fechaNacimiento),
            Validator::validarTelefono($telefono),
            $password !== '' ? Validator::validarPassword($password) : null,
        ]);

        if (!empty($errores)) {
            Controller::error(reset($errores), 422);
        }

        $otro = UsuarioModel::buscarPorCorreo($correo);
        if ($otro && (int) $otro['id'] !== (int) $actual['id']) {
            Controller::error('Ese correo ya está en uso por otra cuenta.', 409);
        }

        $usuario = UsuarioModel::actualizar((int) $actual['id'], [
            'nombre' => $nombre,
            'correo' => $correo,
            'fechaNacimiento' => $fechaNacimiento,
            'telefono' => $telefono,
            'password' => $password,
        ]);

        $_SESSION['usuario'] = $usuario;
        Controller::responder(['ok' => true, 'usuario' => $usuario]);
    }

    public static function eliminarPerfil(): void
    {
        Controller::requerirMetodo(['DELETE', 'POST']);
        $actual = Controller::requerirSesion();

        UsuarioModel::eliminar((int) $actual['id']);
        $_SESSION = [];
        session_destroy();

        Controller::responder(['ok' => true]);
    }
}
