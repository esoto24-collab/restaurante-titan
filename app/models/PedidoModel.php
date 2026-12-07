<?php

require_once __DIR__ . '/../config/database.php';

class PedidoModel
{
    public static function listarPorUsuario(int $idUsuario): array
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->prepare(
            'SELECT id, id_usuario AS idUsuario, fecha, estado, total '
            . 'FROM pedidos WHERE id_usuario = ? ORDER BY id DESC'
        );
        $stmt->execute([$idUsuario]);
        $ordenes = $stmt->fetchAll();

        $stmtDetalle = $pdo->prepare(
            'SELECT nombre_comida AS nombre, precio_unitario AS precio, cantidad, subtotal AS total '
            . 'FROM detalle_pedidos WHERE id_pedido = ? ORDER BY id ASC'
        );

        foreach ($ordenes as &$orden) {
            $stmtDetalle->execute([(int) $orden['id']]);
            $orden['detalles'] = $stmtDetalle->fetchAll();
        }

        return $ordenes;
    }

    public static function buscarPorId(int $idPedido): ?array
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->prepare(
            'SELECT id, id_usuario AS idUsuario, fecha, estado, total '
            . 'FROM pedidos WHERE id = ? LIMIT 1'
        );
        $stmt->execute([$idPedido]);
        $orden = $stmt->fetch();
        if (!$orden) {
            return null;
        }

        $stmtDetalle = $pdo->prepare(
            'SELECT nombre_comida AS nombre, precio_unitario AS precio, cantidad, subtotal AS total '
            . 'FROM detalle_pedidos WHERE id_pedido = ? ORDER BY id ASC'
        );
        $stmtDetalle->execute([$idPedido]);
        $orden['detalles'] = $stmtDetalle->fetchAll();

        return $orden;
    }

    public static function crearPedido(int $idUsuario, array $items): array
    {
        $pdo = Database::obtenerConexion();

        $pdo->beginTransaction();

        try {
            $stmtPedido = $pdo->prepare(
                "INSERT INTO pedidos (id_usuario, fecha, estado, total) VALUES (?, CURDATE(), 'Pendiente', 0.00)"
            );
            $stmtPedido->execute([$idUsuario]);
            $idPedido = (int) $pdo->lastInsertId();

            $stmtBuscarPorNombre = $pdo->prepare('SELECT id FROM comidas WHERE LOWER(nombre) = LOWER(?) LIMIT 1');
            $stmtDetalleSp = $pdo->prepare('CALL sp_agregar_detalle_pedido(?, ?, ?, @subtotal)');
            $total = 0.0;

            foreach ($items as $item) {
                $cantidad = (int) ($item['cantidad'] ?? 0);
                $idComida = isset($item['idComida']) ? (int) $item['idComida'] : 0;

                if ($idComida <= 0 && !empty($item['nombre'])) {
                    $stmtBuscarPorNombre->execute([trim((string) $item['nombre'])]);
                    $fila = $stmtBuscarPorNombre->fetch();
                    $idComida = $fila ? (int) $fila['id'] : 0;
                }

                if ($idComida <= 0) {
                    throw new RuntimeException('Uno de los productos del carrito ya no existe.');
                }

                $stmtDetalleSp->execute([$idPedido, $idComida, $cantidad]);

                $stmtDetalleSp->closeCursor();

                $resSub = $pdo->query('SELECT @subtotal AS subtotal')->fetch();
                $subtotal = (float) ($resSub['subtotal'] ?? -1);

                if ($subtotal < 0) {
                    throw new RuntimeException('Stock insuficiente para completar el pedido.');
                }

                $total += $subtotal;
            }

            $stmtTotal = $pdo->prepare('UPDATE pedidos SET total = ? WHERE id = ?');
            $stmtTotal->execute([$total, $idPedido]);

            $pdo->commit();
            return self::buscarPorId($idPedido) ?? [];
        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $e;
        }
    }
}