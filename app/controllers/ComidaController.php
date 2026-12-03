<?php

require_once __DIR__ . '/../core/Controller.php';
require_once __DIR__ . '/../core/Validator.php';
require_once __DIR__ . '/../models/ComidaModel.php';
require_once __DIR__ . '/../models/CategoriaModel.php';

class ComidaController
{
    public static function listar(): void
    {
        Controller::requerirMetodo(['GET']);
        $comidas = ComidaModel::listar();
        Controller::responder(['ok' => true, 'comidas' => $comidas]);
    }

    public static function crear(): void
    {
        Controller::requerirMetodo(['POST']);
        Controller::requerirAdmin();

        $datos = Controller::leerJson();
        $preparado = self::validarYPreparar($datos);

        $comida = ComidaModel::crear($preparado);
        Controller::responder(['ok' => true, 'comida' => $comida], 201);
    }

    public static function actualizar(): void
    {
        Controller::requerirMetodo(['PUT', 'POST']);
        Controller::requerirAdmin();

        $datos = Controller::leerJson();
        $id = isset($datos['id']) ? (int) $datos['id'] : (int) ($_GET['id'] ?? 0);
        if ($id <= 0) {
            Controller::error('Identificador de comida inválido.', 422);
        }

        $preparado = self::validarYPreparar($datos);
        $comida = ComidaModel::actualizar($id, $preparado);
        if (!$comida) {
            Controller::error('No se encontró la comida a editar.', 404);
        }

        Controller::responder(['ok' => true, 'comida' => $comida]);
    }

    public static function eliminar(): void
    {
        Controller::requerirMetodo(['DELETE', 'POST']);
        Controller::requerirAdmin();

        $datos = Controller::leerJson();
        $id = isset($datos['id']) ? (int) $datos['id'] : (int) ($_GET['id'] ?? 0);
        if ($id <= 0) {
            Controller::error('Identificador de comida inválido.', 422);
        }

        $eliminada = ComidaModel::eliminar($id);
        if (!$eliminada) {
            Controller::error('No se encontró la comida a eliminar.', 404);
        }

        Controller::responder(['ok' => true]);
    }

    private static function validarYPreparar(array $datos): array
    {
        if ($msg = Validator::validarComida($datos)) {
            Controller::error($msg, 422);
        }

        $nombreCategoria = Validator::limpiarTexto($datos['categoria'] ?? '');
        $categoria = CategoriaModel::buscarPorNombre($nombreCategoria);
        if (!$categoria) {
            Controller::error('La categoría seleccionada no existe.', 422);
        }

        $imagen = self::procesarImagen((string) ($datos['imagen'] ?? ''), $categoria['imagen']);

        return [
            'id_categoria' => (int) $categoria['id'],
            'nombre' => Validator::limpiarTexto($datos['nombre']),
            'descripcion' => Validator::limpiarTexto($datos['descripcion']),
            'precio' => round((float) $datos['precio'], 2),
            'stock' => (int) $datos['stock'],
            'imagen' => $imagen,
        ];
    }

    private static function procesarImagen(string $imagen, string $fallback): string
    {
        $limpia = trim($imagen);
        if ($limpia === '') {
            return $fallback;
        }

        if (str_starts_with($limpia, 'data:image/')) {
            if (!preg_match('#^data:image/(png|jpe?g|webp|gif);base64,(.+)$#i', $limpia, $coincidencia)) {
                Controller::error('Formato de imagen no soportado.', 422);
            }

            $binario = base64_decode($coincidencia[2], true);
            if ($binario === false || strlen($binario) > 2 * 1024 * 1024) {
                Controller::error('La imagen supera el límite de 2 MB o está dañada.', 422);
            }

            $ext = strtolower($coincidencia[1]) === 'jpeg' ? 'jpg' : strtolower($coincidencia[1]);
            $carpeta = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'comidas';
            if (!is_dir($carpeta)) {
                mkdir($carpeta, 0775, true);
            }

            $nombreArchivo = uniqid('comida_', true) . '.' . $ext;
            file_put_contents($carpeta . DIRECTORY_SEPARATOR . $nombreArchivo, $binario);
            return 'uploads/comidas/' . $nombreArchivo;
        }

        if (str_starts_with($limpia, '/src/')) {
            $limpia = ltrim($limpia, '/');
        }

        return mb_substr($limpia, 0, 255);
    }
}
