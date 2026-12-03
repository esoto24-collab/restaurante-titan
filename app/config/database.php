<?php

require_once __DIR__ . '/env.php';

class Database
{
    private static ?PDO $pdo = null;

    // Conecta con la base usando el usuario limitado de la app
    public static function obtenerConexion(): PDO
    {
        if (self::$pdo !== null) {
            return self::$pdo;
        }

        $host = obtenerEnv('DB_HOST', '127.0.0.1');
        $port = obtenerEnv('DB_PORT', '3307');
        $dbname = obtenerEnv('DB_NAME', 'restaurante_titan');
        $user = obtenerEnv('DB_USER', 'titan_app');
        $pass = obtenerEnv('DB_PASS', '');

        $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4";

        self::$pdo = new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);

        return self::$pdo;
    }

    public static function claveAes(): string
    {
        $clave = obtenerEnv('APP_AES_KEY');
        if ($clave === '') {
            throw new RuntimeException('Falta APP_AES_KEY en el entorno.');
        }
        return $clave;
    }
}
