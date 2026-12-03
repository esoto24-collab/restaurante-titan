<?php

require_once __DIR__ . '/../app/core/Controller.php';
require_once __DIR__ . '/../app/controllers/AuthController.php';
require_once __DIR__ . '/../app/controllers/CategoriaController.php';
require_once __DIR__ . '/../app/controllers/ComidaController.php';
require_once __DIR__ . '/../app/controllers/PedidoController.php';
require_once __DIR__ . '/../app/controllers/EstadisticaController.php';

$recurso = $_GET['recurso'] ?? '';
$accion = $_GET['accion'] ?? '';
$metodo = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

try {
    switch ($recurso) {
        case 'auth':
            match ($accion) {
                'sesion' => AuthController::sesion(),
                'registro' => AuthController::registro(),
                'login' => AuthController::login(),
                'logout' => AuthController::logout(),
                'editar' => AuthController::editarPerfil(),
                'eliminar' => AuthController::eliminarPerfil(),
                default => Controller::error('Acción de autenticación no encontrada.', 404),
            };
            break;

        case 'categorias':
            CategoriaController::listar();
            break;

        case 'comidas':
            if ($accion === 'crear' || ($accion === '' && $metodo === 'POST')) {
                ComidaController::crear();
            } elseif ($accion === 'actualizar' || ($accion === '' && $metodo === 'PUT')) {
                ComidaController::actualizar();
            } elseif ($accion === 'eliminar' || ($accion === '' && $metodo === 'DELETE')) {
                ComidaController::eliminar();
            } else {
                ComidaController::listar();
            }
            break;

        case 'pedidos':
            if ($accion === 'crear' || ($accion === '' && $metodo === 'POST')) {
                PedidoController::crear();
            } else {
                PedidoController::listar();
            }
            break;

        case 'estadisticas':
            if ($accion === 'probar-ddl') {
                EstadisticaController::probarDdl();
            } else {
                EstadisticaController::resumen();
            }
            break;

        default:
            Controller::error('Recurso de API no encontrado.', 404);
    }
} catch (Throwable $e) {
    Controller::error('Ocurrió un error interno en el servidor.', 500);
}
