<?php

require_once __DIR__ . '/../config/database.php';

class EstadisticaModel
{
    public static function obtenerResumen(): array
    {
        $pdo = Database::obtenerConexion();
        $fila = $pdo->query(
            'SELECT total_comidas, total_pedidos, total_usuarios, total_ganancias FROM vista_resumen_estadisticas'
        )->fetch();

        return [
            'totalComidas' => (int) ($fila['total_comidas'] ?? 0),
            'totalPedidos' => (int) ($fila['total_pedidos'] ?? 0),
            'totalUsuarios' => (int) ($fila['total_usuarios'] ?? 0),
            'totalGanancias' => (float) ($fila['total_ganancias'] ?? 0),
        ];
    }

    public static function obtenerBitacora(int $limite = 15): array
    {
        $pdo = Database::obtenerConexion();
        $stmt = $pdo->prepare(
            'SELECT id, id_comida, accion, nombre_comida, precio_anterior, precio_nuevo, '
            . 'stock_anterior, stock_nuevo, fecha_evento '
            . 'FROM bitacora_comidas ORDER BY id DESC LIMIT ?'
        );
        $stmt->bindValue(1, max(1, min(100, $limite)), PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll();
    }

    // Intenta crear una tabla con el usuario limitado para comprobar bloqueo DDL
    public static function probarBloqueoDdl(): array
    {
        $pdo = Database::obtenerConexion();
        try {
            $pdo->exec('CREATE TABLE _prueba_ddl_bloqueada (id INT)');
            return [
                'bloqueado' => false,
                'mensaje' => 'Advertencia: el usuario actual sí pudo ejecutar CREATE TABLE.',
            ];
        } catch (PDOException $e) {
            return [
                'bloqueado' => true,
                'codigo' => $e->getCode(),
                'mensaje' => $e->getMessage(),
            ];
        }
    }
}
