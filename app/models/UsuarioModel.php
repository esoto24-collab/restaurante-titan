<?php

require_once __DIR__ . '/../config/database.php';

class UsuarioModel
{
    public static function buscarPorCorreo(string $correo, bool $incluirHash = false): ?array
    {
        $pdo = Database::obtenerConexion();
        $clave = Database::claveAes();

        $campos = 'id, nombre, correo, fecha_nacimiento AS fechaNacimiento, '
            . 'CAST(AES_DECRYPT(telefono_cifrado, UNHEX(MD5(?))) AS CHAR) AS telefono, rol';
        if ($incluirHash) {
            $campos .= ', password_hash';
        }

        $stmt = $pdo->prepare("SELECT {$campos} FROM usuarios WHERE LOWER(correo) = LOWER(?) LIMIT 1");
        $stmt->execute([$clave, $correo]);
        $fila = $stmt->fetch();

        return $fila ?: null;
    }

    public static function buscarPorId(int $id): ?array
    {
        $pdo = Database::obtenerConexion();
        $clave = Database::claveAes();

        $stmt = $pdo->prepare(
            'SELECT id, nombre, correo, fecha_nacimiento AS fechaNacimiento, '
            . 'CAST(AES_DECRYPT(telefono_cifrado, UNHEX(MD5(?))) AS CHAR) AS telefono, rol '
            . 'FROM usuarios WHERE id = ? LIMIT 1'
        );
        $stmt->execute([$clave, $id]);
        $fila = $stmt->fetch();

        return $fila ?: null;
    }

    public static function crear(array $datos): array
    {
        $pdo = Database::obtenerConexion();
        $clave = Database::claveAes();
        $hash = password_hash($datos['password'], PASSWORD_BCRYPT);

        $stmt = $pdo->prepare(
            'INSERT INTO usuarios (nombre, correo, fecha_nacimiento, telefono_cifrado, password_hash, rol) '
            . 'VALUES (?, ?, ?, AES_ENCRYPT(?, UNHEX(MD5(?))), ?, ?)'
        );
        $stmt->execute([
            $datos['nombre'],
            $datos['correo'],
            $datos['fechaNacimiento'],
            $datos['telefono'],
            $clave,
            $hash,
            'user',
        ]);

        $id = (int) $pdo->lastInsertId();
        return self::buscarPorId($id) ?? [];
    }

    public static function actualizar(int $id, array $datos): ?array
    {
        $pdo = Database::obtenerConexion();
        $clave = Database::claveAes();

        if (!empty($datos['password'])) {
            $hash = password_hash($datos['password'], PASSWORD_BCRYPT);
            $stmt = $pdo->prepare(
                'UPDATE usuarios SET nombre = ?, correo = ?, fecha_nacimiento = ?, '
                . 'telefono_cifrado = AES_ENCRYPT(?, UNHEX(MD5(?))), password_hash = ? '
                . 'WHERE id = ?'
            );
            $stmt->execute([
                $datos['nombre'],
                $datos['correo'],
                $datos['fechaNacimiento'],
                $datos['telefono'],
                $clave,
                $hash,
                $id,
            ]);
        } else {
            $stmt = $pdo->prepare(
                'UPDATE usuarios SET nombre = ?, correo = ?, fecha_nacimiento = ?, '
                . 'telefono_cifrado = AES_ENCRYPT(?, UNHEX(MD5(?))) '
                . 'WHERE id = ?'
            );
            $stmt->execute([
                $datos['nombre'],
                $datos['correo'],
                $datos['fechaNacimiento'],
                $datos['telefono'],
                $clave,
                $id,
            ]);
        }

        return self::buscarPorId($id);
    }

    public static function eliminar(int $id): bool
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->prepare('DELETE FROM usuarios WHERE id = ?');
        $stmt->execute([$id]);
        return $stmt->rowCount() > 0;
    }
}
