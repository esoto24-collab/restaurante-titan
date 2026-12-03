<?php

// Lee las variables del archivo .env si existe
function cargarEntorno(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    $config = [];
    $rutaEnv = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . '.env';

    if (is_file($rutaEnv) && is_readable($rutaEnv)) {
        $lineas = file($rutaEnv, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lineas as $linea) {
            $linea = trim($linea);
            if ($linea === '' || str_starts_with($linea, '#')) {
                continue;
            }
            $pos = strpos($linea, '=');
            if ($pos === false) {
                continue;
            }
            $clave = trim(substr($linea, 0, $pos));
            $valor = trim(substr($linea, $pos + 1));
            $valor = trim($valor, "\"'");
            $config[$clave] = $valor;
        }
    }

    return $config;
}

function obtenerEnv(string $clave, string $predeterminado = ''): string
{
    $config = cargarEntorno();
    if (array_key_exists($clave, $config)) {
        return $config[$clave];
    }
    $valor = $_SERVER[$clave] ?? $_ENV[$clave] ?? getenv($clave);
    return ($valor !== false && $valor !== null && $valor !== '') ? (string) $valor : $predeterminado;
}