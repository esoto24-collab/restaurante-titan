<?php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../models/EstadisticaModel.php';

class EstadisticaController
{
    public static function resumen(): void
    {
        Controller::requerirMetodo(['GET']);
        Controller::requerirAdmin();

        $resumen = EstadisticaModel::obtenerResumen();
        $bitacora = EstadisticaModel::obtenerBitacora(15);

        Controller::responder([
            'ok' => true,
            'estadisticas' => $resumen,
            'bitacora' => $bitacora,
        ]);
    }

    public static function probarDdl(): void
    {
        Controller::requerirMetodo(['POST']);
        Controller::requerirAdmin();

        $resultado = EstadisticaModel::probarBloqueoDdl();
        Controller::responder([
            'ok' => true,
            'pruebaDdl' => $resultado,
        ]);
    }
}
