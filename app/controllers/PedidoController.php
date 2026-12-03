<?php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../models/PedidoModel.php';

class PedidoController
{
    public static function listar(): void
    {
        Controller::requerirMetodo(['GET']);
        $usuario = Controller::requerirSesion();

        $pedidos = PedidoModel::listarPorUsuario((int) $usuario['id']);
        Controller::responder(['ok' => true, 'pedidos' => $pedidos]);
    }

    public static function crear(): void
    {
        Controller::requerirMetodo(['POST']);
        $usuario = Controller::requerirSesion();
        $datos = Controller::leerJson();

        $items = $datos['items'] ?? [];
        if (!is_array($items) || count($items) === 0) {
            Controller::error('Tu pedido está vacío.', 422);
        }

        foreach ($items as $item) {
            $cantidad = (int) ($item['cantidad'] ?? 0);
            if ($cantidad <= 0) {
                Controller::error('Cada producto debe tener una cantidad mayor a 0.', 422);
            }
        }

        try {
            $orden = PedidoModel::crearPedido((int) $usuario['id'], $items);
            Controller::responder(['ok' => true, 'orden' => $orden], 201);
        } catch (PDOException $e) {
            $mensaje = $e->getCode() === '45000'
                ? 'Stock insuficiente para completar el pedido.'
                : 'No se pudo registrar el pedido.';
            Controller::error($mensaje, 409);
        } catch (RuntimeException $e) {
            Controller::error($e->getMessage(), 409);
        }
    }
}
