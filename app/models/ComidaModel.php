<?php

require_once __DIR__ . '/../config/database.php';

class ComidaModel
{
    public static function listar(): array
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->query(
            'SELECT id, nombre, descripcion, precio, stock, imagen, id_categoria, categoria '
            . 'FROM vista_catalogo_comidas ORDER BY id ASC'
        );
        return $stmt->fetchAll();
    }

    public static function buscarPorId(int $id): ?array
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->prepare(
            'SELECT id, nombre, descripcion, precio, stock, imagen, id_categoria, categoria '
            . 'FROM vista_catalogo_comidas WHERE id = ? LIMIT 1'
        );
        $stmt->execute([$id]);
        $fila = $stmt->fetch();
        return $fila ?: null;
    }

    public static function crear(array $datos): array
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->prepare(
            'INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen) '
            . 'VALUES (?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $datos['id_categoria'],
            $datos['nombre'],
            $datos['descripcion'],
            $datos['precio'],
            $datos['stock'],
            $datos['imagen'],
        ]);

        $id = (int) $pdo->lastInsertId();
        return self::buscarPorId($id) ?? [];
    }

    public static function actualizar(int $id, array $datos): ?array
    {
        $pdo = Database::obtenerConexion();
        $existente = self::buscarPorId($id);
        if (!$existente) {
            return null;
        }

        $stmt = $pdo->prepare(
            'UPDATE comidas SET id_categoria = ?, nombre = ?, descripcion = ?, '
            . 'precio = ?, stock = ?, imagen = ? WHERE id = ?'
        );
        $stmt->execute([
            $datos['id_categoria'],
            $datos['nombre'],
            $datos['descripcion'],
            $datos['precio'],
            $datos['stock'],
            $datos['imagen'],
            $id,
        ]);

        return self::buscarPorId($id);
    }

    public static function eliminar(int $id): bool
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->prepare('DELETE FROM comidas WHERE id = ?');
        $stmt->execute([$id]);
        return $stmt->rowCount() > 0;
    }
}