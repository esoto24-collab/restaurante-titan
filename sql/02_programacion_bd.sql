-- USE restaurante_titan;

-- Vistas para consultas directas
CREATE OR REPLACE VIEW vista_catalogo_comidas AS
SELECT
  c.id,
  c.nombre,
  c.descripcion,
  c.precio,
  c.stock,
  c.imagen,
  c.id_categoria,
  cat.nombre AS categoria
FROM comidas c
INNER JOIN categorias cat ON cat.id = c.id_categoria
ORDER BY c.id ASC;

CREATE OR REPLACE VIEW vista_categorias_resumen AS
SELECT
  cat.id,
  cat.nombre,
  cat.descripcion,
  cat.imagen,
  COUNT(c.id) AS disponibles
FROM categorias cat
LEFT JOIN comidas c ON c.id_categoria = cat.id
GROUP BY cat.id, cat.nombre, cat.descripcion, cat.imagen
ORDER BY cat.id ASC;

CREATE OR REPLACE VIEW vista_resumen_estadisticas AS
SELECT
  (SELECT COUNT(*) FROM comidas) AS total_comidas,
  (SELECT COUNT(*) FROM pedidos) AS total_pedidos,
  (SELECT COUNT(*) FROM usuarios) AS total_usuarios,
  (SELECT COALESCE(SUM(total), 0.00) FROM pedidos WHERE estado <> 'Cancelado') AS total_ganancias;

DELIMITER $$

-- Procedimiento para agregar un producto al pedido y descontar stock
DROP PROCEDURE IF EXISTS sp_agregar_detalle_pedido $$
CREATE PROCEDURE sp_agregar_detalle_pedido(
  IN p_id_pedido INT UNSIGNED,
  IN p_id_comida INT UNSIGNED,
  IN p_cantidad INT UNSIGNED,
  OUT p_subtotal DECIMAL(10, 2)
)
BEGIN
  DECLARE v_nombre VARCHAR(100) DEFAULT NULL;
  DECLARE v_precio DECIMAL(10, 2) DEFAULT 0.00;
  DECLARE v_stock INT UNSIGNED DEFAULT 0;
  DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_nombre = NULL;

  IF p_cantidad IS NULL OR p_cantidad <= 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'La cantidad debe ser mayor a cero.';
  END IF;

  SELECT nombre, precio, stock
  INTO v_nombre, v_precio, v_stock
  FROM comidas
  WHERE id = p_id_comida
  FOR UPDATE;

  IF v_nombre IS NULL THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Comida no encontrada.';
  END IF;

  IF v_stock < p_cantidad THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Stock insuficiente para completar el pedido.';
  END IF;

  SET p_subtotal = v_precio * p_cantidad;

  UPDATE comidas
  SET stock = stock - p_cantidad
  WHERE id = p_id_comida;

  INSERT INTO detalle_pedidos (
    id_pedido,
    id_comida,
    nombre_comida,
    precio_unitario,
    cantidad,
    subtotal
  ) VALUES (
    p_id_pedido,
    p_id_comida,
    v_nombre,
    v_precio,
    p_cantidad,
    p_subtotal
  );
END $$

-- Disparadores de auditoria en comidas
DROP TRIGGER IF EXISTS trg_comidas_after_insert $$
CREATE TRIGGER trg_comidas_after_insert
AFTER INSERT ON comidas
FOR EACH ROW
BEGIN
  INSERT INTO bitacora_comidas (
    id_comida,
    accion,
    nombre_comida,
    precio_nuevo,
    stock_nuevo
  ) VALUES (
    NEW.id,
    'INSERT',
    NEW.nombre,
    NEW.precio,
    NEW.stock
  );
END $$

DROP TRIGGER IF EXISTS trg_comidas_after_update $$
CREATE TRIGGER trg_comidas_after_update
AFTER UPDATE ON comidas
FOR EACH ROW
BEGIN
  INSERT INTO bitacora_comidas (
    id_comida,
    accion,
    nombre_comida,
    precio_anterior,
    precio_nuevo,
    stock_anterior,
    stock_nuevo
  ) VALUES (
    NEW.id,
    'UPDATE',
    NEW.nombre,
    OLD.precio,
    NEW.precio,
    OLD.stock,
    NEW.stock
  );
END $$

DROP TRIGGER IF EXISTS trg_comidas_after_delete $$
CREATE TRIGGER trg_comidas_after_delete
AFTER DELETE ON comidas
FOR EACH ROW
BEGIN
  INSERT INTO bitacora_comidas (
    id_comida,
    accion,
    nombre_comida,
    precio_anterior,
    stock_anterior
  ) VALUES (
    OLD.id,
    'DELETE',
    OLD.nombre,
    OLD.precio,
    OLD.stock
  );
END $$

DELIMITER ;
