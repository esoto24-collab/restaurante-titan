<?php

class Validator
{
    public static function limpiarTexto(?string $valor): string
    {
        return trim((string) ($valor ?? ''));
    }

    public static function validarNombre(string $nombre): ?string
    {
        $limpio = self::limpiarTexto($nombre);
        $len = mb_strlen($limpio);
        if ($len < 2 || $len > 120) {
            return 'El nombre debe tener entre 2 y 120 caracteres.';
        }
        if (!preg_match("/^[A-Za-zÀ-ÿ\x{00f1}\x{00d1}\s'\-]+$/u", $limpio)) {
            return 'El nombre solo puede contener letras y espacios.';
        }
        return null;
    }

    public static function validarCorreo(string $correo): ?string
    {
        $limpio = mb_strtolower(self::limpiarTexto($correo));
        $len = mb_strlen($limpio);
        if ($len < 5 || $len > 120 || !filter_var($limpio, FILTER_VALIDATE_EMAIL)) {
            return 'Ingresa un correo electrónico válido.';
        }
        return null;
    }

    public static function validarFechaNacimiento(string $fecha): ?string
    {
        $limpia = self::limpiarTexto($fecha);
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $limpia)) {
            return 'La fecha de nacimiento debe tener formato YYYY-MM-DD.';
        }
        [$anio, $mes, $dia] = array_map('intval', explode('-', $limpia));
        if (!checkdate($mes, $dia, $anio)) {
            return 'La fecha de nacimiento no es válida.';
        }
        if ($limpia > date('Y-m-d') || $anio < 1900) {
            return 'La fecha de nacimiento está fuera de rango.';
        }
        return null;
    }

    public static function validarTelefono(string $telefono): ?string
    {
        $limpio = self::limpiarTexto($telefono);
        $len = mb_strlen($limpio);
        if ($len < 2 || $len > 20) {
            return 'El teléfono debe tener entre 2 y 20 caracteres.';
        }
        if (!preg_match('/^[0-9+\-\s()]+$/', $limpio)) {
            return 'El teléfono contiene caracteres inválidos.';
        }
        return null;
    }

    public static function validarPassword(string $password): ?string
    {
        $len = mb_strlen($password);
        if ($len < 8 || $len > 64) {
            return 'La contraseña debe tener entre 8 y 64 caracteres.';
        }
        return null;
    }

    public static function validarComida(array $datos): ?string
    {
        $nombre = self::limpiarTexto($datos['nombre'] ?? '');
        $descripcion = self::limpiarTexto($datos['descripcion'] ?? '');
        $categoria = self::limpiarTexto($datos['categoria'] ?? '');

        if (mb_strlen($nombre) < 2 || mb_strlen($nombre) > 100) {
            return 'El nombre de la comida debe tener entre 2 y 100 caracteres.';
        }
        if (mb_strlen($descripcion) < 5 || mb_strlen($descripcion) > 255) {
            return 'La descripción debe tener entre 5 y 255 caracteres.';
        }
        if ($categoria === '') {
            return 'Selecciona una categoría válida.';
        }
        if (!isset($datos['precio']) || !is_numeric($datos['precio']) || (float) $datos['precio'] <= 0) {
            return 'El precio debe ser un número mayor a 0.';
        }
        if (!isset($datos['stock']) || filter_var($datos['stock'], FILTER_VALIDATE_INT) === false || (int) $datos['stock'] < 0) {
            return 'El stock debe ser un número entero mayor o igual a 0.';
        }
        return null;
    }
}
