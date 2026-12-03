<?php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../models/CategoriaModel.php';

class CategoriaController
{
    public static function listar(): void
    {
        Controller::requerirMetodo(['GET']);
        $categorias = CategoriaModel::listar();
        Controller::responder(['ok' => true, 'categorias' => $categorias]);
    }
}
