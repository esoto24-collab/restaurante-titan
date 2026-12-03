<?php

require_once __DIR__ . '/../config/database.php';

class CategoriaModel
{
    public static function listar(): array
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->query('SELECT id, nombre, descripcion, imagen, disponibles FROM vista_categorias_resumen');
        return $stmt->fetchAll();
    }

    public static function buscarPorNombre(string $nombre): ?array
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->prepare('SELECT id, nombre, descripcion, imagen FROM categorias WHERE nombre = ? LIMIT 1');
        $stmt->execute([$nombre]);
        $fila = $stmt->fetch();
        return $fila ?: null;
    }
}
