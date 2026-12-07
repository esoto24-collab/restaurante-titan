<?php

require_once __DIR__ . '/../config/database.php';

class EstadisticaModel
{
    public static function obtenerResumen(): array
    {
        $pdo = Database::obtenerConexion();

        // Consultas directas sencillas en lugar de crear una vista extra en MySQL (borrar despues)
        $totalComidas = (int) $pdo->query('SELECT COUNT(*) FROM comidas')->fetchColumn();
        $totalPedidos = (int) $pdo->query('SELECT COUNT(*) FROM pedidos')->fetchColumn();
        $totalUsuarios = (int) $pdo->query('SELECT COUNT(*) FROM usuarios')->fetchColumn();
        $totalGanancias = (float) $pdo->query(
            "SELECT COALESCE(SUM(total), 0) FROM pedidos WHERE estado <> 'Cancelado'"
        )->fetchColumn();

        return [
            'totalComidas' => $totalComidas,
            'totalPedidos' => $totalPedidos,
            'totalUsuarios' => $totalUsuarios,
            'totalGanancias' => $totalGanancias,
        ];
    }

    public static function obtenerBitacora(int $limite = 15): array
    {
        $pdo = Database::obtenerConexion();
        $limiteSeguro = max(1, min(100, (int) $limite));

        $sql = "SELECT id, mensaje, fecha FROM bitacora ORDER BY id DESC LIMIT {$limiteSeguro}";
        return $pdo->query($sql)->fetchAll();
    }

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