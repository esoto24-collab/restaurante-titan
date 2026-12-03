-- USE restaurante_titan;

-- Categorias iniciales
INSERT INTO categorias (nombre, descripcion, imagen) VALUES
('Pizza', 'Masa artesanal horneada al momento con queso derretido e ingredientes frescos.', 'src/assets/img/categoriaPizza.jpg'),
('Hamburguesa', 'Carne jugosa a la parrilla en pan brioche con queso fundido y aderezos de la casa.', 'src/assets/img/categoriaHamburguesa.jpg'),
('Sushi', 'Rollos frescos, empanizados y especiales preparados al instante con ingredientes selectos.', 'src/assets/img/categoriaSushi.jpg'),
('Papas', 'Crujientes papas a la francesa, gajo y especiales bañadas en queso y toppings.', 'src/assets/img/categoriaPapas.jpg'),
('Boneless', 'Trozos de pechuga de pollo empanizados y bañados en tu salsa favorita.', 'src/assets/img/categoriaBoneless.jpg'),
('Alitas', 'Alitas crujientes y jugosas glaseadas en salsas clásicas, dulces o extra picantes.', 'src/assets/img/categoriaAlitas.jpg')
ON DUPLICATE KEY UPDATE
  descripcion = VALUES(descripcion),
  imagen = VALUES(imagen);

-- Usuarios iniciales (admin y cliente de prueba)
INSERT INTO usuarios (nombre, correo, fecha_nacimiento, telefono_cifrado, password_hash, rol)
SELECT
  'Jesus Admin',
  'admin@titan.com',
  '2000-01-01',
  AES_ENCRYPT('6120000000', UNHEX(MD5('Titan_Clave_AES_2026_Segura!'))),
  '$2y$10$LbWaW.SxqkUzjbP/b/tmoOQa1J3mZXMC3anGwQsvRUgz8OjzKPIc2',
  'admin'
WHERE NOT EXISTS (SELECT 1 FROM usuarios WHERE correo = 'admin@titan.com');

INSERT INTO usuarios (nombre, correo, fecha_nacimiento, telefono_cifrado, password_hash, rol)
SELECT
  'Ana Cliente',
  'ana@ejemplo.com',
  '2001-05-14',
  AES_ENCRYPT('6121112233', UNHEX(MD5('Titan_Clave_AES_2026_Segura!'))),
  '$2y$10$jLCSMUKfygtcGhyTWxoKp.yqQYRb8wrfpEgwvLd6v1GNTflBjCXdu',
  'user'
WHERE NOT EXISTS (SELECT 1 FROM usuarios WHERE correo = 'ana@ejemplo.com');

-- Comidas iniciales
INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Pizza Coloso de Pepperoni', 'Masa gruesa horneada en piedra, salsa de tomate especiada, doble capa de mozzarella fundida y abundante pepperoni crujiente.', 245.00, 15, 'src/assets/img/categoriaPizza.jpg'
FROM categorias WHERE nombre = 'Pizza'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Pizza Coloso de Pepperoni');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Pizza Megalodón Cuatro Quesos', 'Mezcla cremosa de mozzarella, cheddar, parmesano y queso azul sobre base artesanal con toque de ajo rostizado y orégano.', 260.00, 12, 'src/assets/img/categoriaPizza.jpg'
FROM categorias WHERE nombre = 'Pizza'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Pizza Megalodón Cuatro Quesos');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Rollo Leviatán Empanizado', 'Rollo crujiente relleno de camarón tempura, queso crema y aguacate, coronado con surimi tampico y salsa de anguila.', 165.00, 18, 'src/assets/img/categoriaSushi.jpg'
FROM categorias WHERE nombre = 'Sushi'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Rollo Leviatán Empanizado');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Rollo Titán Fuego', 'Rollo especial con salmón, pepino y queso crema, cubierto con láminas de atún sellado, chile serrano y aderezo chipotle.', 175.00, 14, 'src/assets/img/categoriaSushi.jpg'
FROM categorias WHERE nombre = 'Sushi'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Rollo Titán Fuego');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Papas Volcán de Queso y Tocino', 'Montaña de papas a la francesa doradas y crujientes bañadas en salsa de queso cheddar caliente, trozos de tocino y cebollín.', 135.00, 20, 'src/assets/img/categoriaPapas.jpg'
FROM categorias WHERE nombre = 'Papas'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Papas Volcán de Queso y Tocino');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Papas Gajo Bestia', 'Papas gajo sazonadas con especias ahumadas, gratinadas con queso y acompañadas de aderezo ranch de la casa.', 145.00, 16, 'src/assets/img/categoriaPapas.jpg'
FROM categorias WHERE nombre = 'Papas'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Papas Gajo Bestia');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Boneless Titán BBQ Ahumado', 'Jugosos trozos de pechuga empanizados al momento y bañados en salsa BBQ ahumada con un toque dulce y especiado.', 170.00, 15, 'src/assets/img/categoriaBoneless.jpg'
FROM categorias WHERE nombre = 'Boneless'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Boneless Titán BBQ Ahumado');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Boneless Furia Mango Habanero', 'Crujientes boneless cubiertos con glaseado tropical de mango natural y el picor intenso del chile habanero.', 175.00, 14, 'src/assets/img/categoriaBoneless.jpg'
FROM categorias WHERE nombre = 'Boneless'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Boneless Furia Mango Habanero');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Alitas Kraken Búfalo Clásico', 'Alitas doradas por fuera y tiernas por dentro, bañadas en salsa búfalo tradicional con mantequilla y servidas con apio y aderezo.', 180.00, 18, 'src/assets/img/categoriaAlitas.jpg'
FROM categorias WHERE nombre = 'Alitas'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Alitas Kraken Búfalo Clásico');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen)
SELECT id, 'Hamburguesa Cíclope Doble Queso', 'Doble carne de res a la parrilla con doble queso americano y cheddar, lechuga fresca, jitomate y salsa secreta de la casa.', 195.00, 15, 'src/assets/img/categoriaHamburguesa.jpg'
FROM categorias WHERE nombre = 'Hamburguesa'
AND NOT EXISTS (SELECT 1 FROM comidas WHERE nombre = 'Hamburguesa Cíclope Doble Queso');
