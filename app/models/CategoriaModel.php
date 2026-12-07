<?php

require_once __DIR__ . '/../config/database.php';

class CategoriaModel
{
    public static function listar(): array
    {
        $pdo = Database::obtenerConexion();
        $sql = 'SELECT cat.id, cat.nombre, cat.descripcion, cat.imagen, COUNT(c.id) AS disponibles
                FROM categorias cat
                LEFT JOIN comidas c ON c.id_categoria = cat.id
                GROUP BY cat.id, cat.nombre, cat.descripcion, cat.imagen
                ORDER BY cat.id ASC';
        return $pdo->query($sql)->fetchAll();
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