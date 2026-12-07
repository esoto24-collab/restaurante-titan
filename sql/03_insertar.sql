USE restaurante_titan;

INSERT INTO categorias (nombre, descripcion, imagen) VALUES
('Pizza', 'Masa artesanal horneada al momento con queso derretido e ingredientes frescos.', 'src/assets/img/categoriaPizza.jpg'),
('Hamburguesa', 'Carne jugosa a la parrilla en pan brioche con queso fundido y aderezos de la casa.', 'src/assets/img/categoriaHamburguesa.jpg'),
('Sushi', 'Rollos frescos, empanizados y especiales preparados al instante con ingredientes selectos.', 'src/assets/img/categoriaSushi.jpg'),
('Papas', 'Crujientes papas a la francesa, gajo y especiales bañadas en queso y toppings.', 'src/assets/img/categoriaPapas.jpg'),
('Boneless', 'Trozos de pechuga de pollo empanizados y bañados en tu salsa favorita.', 'src/assets/img/categoriaBoneless.jpg'),
('Alitas', 'Alitas crujientes y jugosas glaseadas en salsas clásicas, dulces o extra picantes.', 'src/assets/img/categoriaAlitas.jpg');

INSERT INTO usuarios (nombre, correo, fecha_nacimiento, telefono_cifrado, password_hash, rol) VALUES
('Jesus Admin', 'admin@titan.com', '2000-01-01', AES_ENCRYPT('6120000000', 'clave_secreta_titan'), '$2y$10$LbWaW.SxqkUzjbP/b/tmoOQa1J3mZXMC3anGwQsvRUgz8OjzKPIc2', 'admin'),
('Ana Cliente', 'ana@ejemplo.com', '2001-05-14', AES_ENCRYPT('6121112233', 'clave_secreta_titan'), '$2y$10$jLCSMUKfygtcGhyTWxoKp.yqQYRb8wrfpEgwvLd6v1GNTflBjCXdu', 'user');

INSERT INTO comidas (id_categoria, nombre, descripcion, precio, stock, imagen) VALUES
(1, 'Pizza Coloso de Pepperoni', 'Masa gruesa horneada en piedra, salsa de tomate especiada, doble capa de mozzarella fundida y abundante pepperoni crujiente.', 245.00, 15, 'src/assets/img/categoriaPizza.jpg'),
(1, 'Pizza Megalodón Cuatro Quesos', 'Mezcla cremosa de mozzarella, cheddar, parmesano y queso azul sobre base artesanal con toque de ajo rostizado y orégano.', 260.00, 12, 'src/assets/img/categoriaPizza.jpg'),
(2, 'Hamburguesa Cíclope Doble Queso', 'Doble carne de res a la parrilla con doble queso americano y cheddar, lechuga fresca, jitomate y salsa secreta de la casa.', 195.00, 15, 'src/assets/img/categoriaHamburguesa.jpg'),
(3, 'Rollo Leviatán Empanizado', 'Rollo crujiente relleno de camarón tempura, queso crema y aguacate, coronado con surimi tampico y salsa de anguila.', 165.00, 18, 'src/assets/img/categoriaSushi.jpg'),
(3, 'Rollo Titán Fuego', 'Rollo especial con salmón, pepino y queso crema, cubierto con láminas de atún sellado, chile serrano y aderezo chipotle.', 175.00, 14, 'src/assets/img/categoriaSushi.jpg'),
(4, 'Papas Volcán de Queso y Tocino', 'Montaña de papas a la francesa doradas y crujientes bañadas en salsa de queso cheddar caliente, trozos de tocino y cebollín.', 135.00, 20, 'src/assets/img/categoriaPapas.jpg'),
(4, 'Papas Gajo Bestia', 'Papas gajo sazonadas con especias ahumadas, gratinadas con queso y acompañadas de aderezo ranch de la casa.', 145.00, 16, 'src/assets/img/categoriaPapas.jpg'),
(5, 'Boneless Titán BBQ Ahumado', 'Jugosos trozos de pechuga empanizados al momento y bañados en salsa BBQ ahumada con un toque dulce y especiado.', 170.00, 15, 'src/assets/img/categoriaBoneless.jpg'),
(5, 'Boneless Furia Mango Habanero', 'Crujientes boneless cubiertos con glaseado tropical de mango natural y el picor intenso del chile habanero.', 175.00, 14, 'src/assets/img/categoriaBoneless.jpg'),
(6, 'Alitas Kraken Búfalo Clásico', 'Alitas doradas por fuera y tiernas por dentro, bañadas en salsa búfalo tradicional con mantequilla y servidas con apio y aderezo.', 180.00, 18, 'src/assets/img/categoriaAlitas.jpg');