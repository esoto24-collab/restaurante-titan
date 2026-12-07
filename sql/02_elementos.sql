USE restaurante_titan;

-- 1. VISTA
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
INNER JOIN categorias cat ON cat.id = c.id_categoria;

DELIMITER //

-- 2. PROCEDIMIENTO ALMACENADO
DROP PROCEDURE IF EXISTS sp_agregar_detalle_pedido //
CREATE PROCEDURE sp_agregar_detalle_pedido(
  IN p_id_pedido INT,
  IN p_id_comida INT,
  IN p_cantidad INT,
  OUT p_subtotal DECIMAL(10, 2)
)
BEGIN
  DECLARE v_nombre VARCHAR(100);
  DECLARE v_precio DECIMAL(10, 2);
  DECLARE v_stock INT DEFAULT 0;

  SELECT nombre, precio, stock
  INTO v_nombre, v_precio, v_stock
  FROM comidas
  WHERE id = p_id_comida;

  IF v_stock >= p_cantidad AND p_cantidad > 0 THEN
    SET p_subtotal = v_precio * p_cantidad;

    UPDATE comidas
    SET stock = stock - p_cantidad
    WHERE id = p_id_comida;

    INSERT INTO detalle_pedidos (id_pedido, id_comida, nombre_comida, precio_unitario, cantidad, subtotal)
    VALUES (p_id_pedido, p_id_comida, v_nombre, v_precio, p_cantidad, p_subtotal);
  ELSE
    SET p_subtotal = -1;
  END IF;
END //

-- 3. DISPARADOR (TRIGGER)
DROP TRIGGER IF EXISTS trg_actualizar_comida //
CREATE TRIGGER trg_actualizar_comida
AFTER UPDATE ON comidas
FOR EACH ROW
BEGIN
  INSERT INTO bitacora (mensaje, fecha)
  VALUES (
    CONCAT('Se actualizo ', NEW.nombre, ' | Precio: ', OLD.precio, ' -> ', NEW.precio, ' | Stock: ', OLD.stock, ' -> ', NEW.stock),
    NOW()
  );
END //

DELIMITER ;