-- Base de datos del restaurante
-- CREATE DATABASE IF NOT EXISTS restaurante_titan
--   CHARACTER SET utf8mb4
--   COLLATE utf8mb4_unicode_ci;

-- USE restaurante_titan;

-- Categorias del menu
CREATE TABLE IF NOT EXISTS categorias (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE,
  descripcion VARCHAR(255) NOT NULL,
  imagen VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- Usuarios del sistema
CREATE TABLE IF NOT EXISTS usuarios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  correo VARCHAR(120) NOT NULL UNIQUE,
  fecha_nacimiento DATE NOT NULL,
  telefono_cifrado VARBINARY(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Catalogo de comidas
CREATE TABLE IF NOT EXISTS comidas (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  id_categoria INT UNSIGNED NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255) NOT NULL,
  precio DECIMAL(10, 2) NOT NULL,
  stock INT UNSIGNED NOT NULL DEFAULT 0,
  imagen VARCHAR(255) NOT NULL,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_comidas_categoria
    FOREIGN KEY (id_categoria) REFERENCES categorias(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Pedidos realizados
CREATE TABLE IF NOT EXISTS pedidos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT UNSIGNED NOT NULL,
  fecha DATE NOT NULL,
  estado ENUM('Pendiente', 'Preparando', 'En camino', 'Completado', 'Cancelado') NOT NULL DEFAULT 'Pendiente',
  total DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedidos_usuario
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- Productos dentro de cada pedido
CREATE TABLE IF NOT EXISTS detalle_pedidos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  id_pedido INT UNSIGNED NOT NULL,
  id_comida INT UNSIGNED NULL,
  nombre_comida VARCHAR(100) NOT NULL,
  precio_unitario DECIMAL(10, 2) NOT NULL,
  cantidad INT UNSIGNED NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  CONSTRAINT fk_detalle_pedido
    FOREIGN KEY (id_pedido) REFERENCES pedidos(id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  CONSTRAINT fk_detalle_comida
    FOREIGN KEY (id_comida) REFERENCES comidas(id)
    ON UPDATE CASCADE
    ON DELETE SET NULL
) ENGINE=InnoDB;

-- Registro automatico de cambios en comidas
CREATE TABLE IF NOT EXISTS bitacora_comidas (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  id_comida INT UNSIGNED NOT NULL,
  accion ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
  nombre_comida VARCHAR(100) NOT NULL,
  precio_anterior DECIMAL(10, 2) NULL,
  precio_nuevo DECIMAL(10, 2) NULL,
  stock_anterior INT UNSIGNED NULL,
  stock_nuevo INT UNSIGNED NULL,
  fecha_evento TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
