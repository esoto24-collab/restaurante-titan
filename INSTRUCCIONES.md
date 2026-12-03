# Restaurante Titán — Comida Titánica

**Integrantes del equipo:**
* Etneilav Andreé Soto Valdéz
* Jesus Ivan Jimenez Aguilar
* Carlos Ramses Diaz Florez

---

## 1. Descripción del Problema

Un restaurante de comida rápida requiere digitalizar la gestión de su catálogo de platillos, el registro de clientes y el control de pedidos en línea. Sin una base de datos centralizada ni una API de servidor, la información del menú, las cuentas de usuario, el inventario (stock) y los tickets de compra se pierden al recargar la página y no permiten mantener control administrativo seguro.

## 2. Alcance del Sistema

La aplicación web permite:
- **Clientes:** Navegar por el menú filtrado por categorías, registrarse, iniciar sesión, armar su pedido con validación de stock en tiempo real, confirmar compras y consultar el historial y detalle de sus tickets desde su perfil, además de editar o eliminar su cuenta.
- **Administradores:** Acceder al panel de **Estadísticas** (protegido por sesión y rol `admin`), consultar métricas generales desde una vista de base de datos y agregar, editar, buscar o eliminar platillos del menú con persistencia en MySQL/MariaDB.

---

## 3. Arquitectura MVC y Estructura del Proyecto

El proyecto separa la vista del lado del cliente y la lógica de negocio del lado del servidor bajo el patrón **Modelo-Vista-Controlador (MVC)**:

- **Modelos (`app/models/`):**
  - `UsuarioModel.php`: Gestión de cuentas, hash de contraseñas (`password_hash`/`password_verify`) y cifrado/descifrado de teléfono con `AES_ENCRYPT` / `AES_DECRYPT`.
  - `CategoriaModel.php`: Consulta de categorías desde `vista_categorias_resumen`.
  - `ComidaModel.php`: CRUD de platillos y lectura desde `vista_catalogo_comidas`.
  - `PedidoModel.php`: Registro de pedidos mediante transacción ACID y procedimiento almacenado `sp_agregar_detalle_pedido`.
  - `EstadisticaModel.php`: Lectura de `vista_resumen_estadisticas`, bitácora y prueba de bloqueo DDL.
- **Controladores (`app/controllers/`):**
  - `AuthController.php`, `CategoriaController.php`, `ComidaController.php`, `PedidoController.php`, `EstadisticaController.php`.
  - Validación de entradas (`app/core/Validator.php`), manejo de sesiones y control de acceso por rol.
- **Vistas (`index.html`, `src/js/`, `src/components/`):**
  - Web Components y módulos ES que consumen la API en `api/index.php` mediante `fetch` (`src/js/api.js`).

---

## 4. Base de Datos y Objetos Programados

Scripts reproducibles en la carpeta `sql/`:
1. `sql/01_schema.sql`: Creación de la base de datos `restaurante_titan` y tablas normalizadas con llaves foráneas (`categorias`, `usuarios`, `comidas`, `pedidos`, `detalle_pedidos`, `bitacora_comidas`).
2. `sql/02_programacion_bd.sql`:
   - **Vistas (`VIEW`):**
     - `vista_resumen_estadisticas`: Agrega totales de comidas, pedidos, usuarios y ganancias para el panel de administrador.
     - `vista_catalogo_comidas`: Une `comidas` y `categorias` para el catálogo web.
     - `vista_categorias_resumen`: Calcula la cantidad de platillos disponibles por categoría.
   - **Procedimiento Almacenado (`STORED PROCEDURE`):**
     - `sp_agregar_detalle_pedido(IN p_id_pedido, IN p_id_comida, IN p_cantidad, OUT p_subtotal)`: Bloquea la fila del platillo (`FOR UPDATE`), valida stock disponible, descuenta el inventario e inserta el renglón en `detalle_pedidos`.
   - **Disparadores (`TRIGGER`):**
     - `trg_comidas_after_insert`, `trg_comidas_after_update`, `trg_comidas_after_delete`: Registran automáticamente en `bitacora_comidas` cada alta, cambio de precio/stock o eliminación.
   - **Transacción (`TRANSACTION`):**
     - `PedidoModel::crearPedido()` ejecuta `beginTransaction()`, inserta el encabezado en `pedidos`, llama al procedimiento almacenado por cada artículo, actualiza el total y confirma con `commit()` (o revierte con `rollBack()` ante cualquier error o falta de stock).
3. `sql/03_seed_datos.sql`: Categorías, 10 platillos iniciales y cuentas de prueba.
4. `sql/04_permisos.sql`: Creación del usuario limitado `titan_app`.

### Diagrama Entidad-Relación (DER)

```mermaid
erDiagram
    CATEGORIAS ||--o{ COMIDAS : "contiene"
    USUARIOS ||--o{ PEDIDOS : "realiza"
    PEDIDOS ||--|{ DETALLE_PEDIDOS : "incluye"
    COMIDAS ||--o{ DETALLE_PEDIDOS : "referencia"

    CATEGORIAS {
        int id PK
        varchar nombre UK
        varchar descripcion
        varchar imagen
    }

    USUARIOS {
        int id PK
        varchar nombre
        varchar correo UK
        date fecha_nacimiento
        varbinary telefono_cifrado
        varchar password_hash
        enum rol
        timestamp creado_en
    }

    COMIDAS {
        int id PK
        int id_categoria FK
        varchar nombre
        varchar descripcion
        decimal precio
        int stock
        varchar imagen
        timestamp creado_en
    }

    PEDIDOS {
        int id PK
        int id_usuario FK
        date fecha
        enum estado
        decimal total
        timestamp creado_en
    }

    DETALLE_PEDIDOS {
        int id PK
        int id_pedido FK
        int id_comida FK
        varchar nombre_comida
        decimal precio_unitario
        int cantidad
        decimal subtotal
    }

    BITACORA_COMIDAS {
        int id PK
        int id_comida
        enum accion
        varchar nombre_comida
        decimal precio_anterior
        decimal precio_nuevo
        int stock_anterior
        int stock_nuevo
        timestamp fecha_evento
    }
```

---

## 5. Seguridad y Mínimo Privilegio

- **Consultas parametrizadas:** Todas las consultas utilizan sentencias preparadas con PDO (`ATTR_EMULATE_PREPARES => false`).
- **Hash de contraseñas:** Uso de `password_hash(..., PASSWORD_BCRYPT)` y `password_verify()` en PHP.
- **Cifrado de datos sensibles:** El teléfono del usuario se almacena cifrado en `usuarios.telefono_cifrado` mediante `AES_ENCRYPT` y se lee con `AES_DECRYPT` usando `APP_AES_KEY`.
- **Separación de roles en MySQL/MariaDB:**
  - La cuenta `root` se usa únicamente en el despliegue inicial de los scripts `sql/`.
  - La aplicación web conecta exclusivamente con `titan_app` (`SELECT, INSERT, UPDATE, DELETE, EXECUTE` sobre `restaurante_titan.*`), sin permisos DDL (`CREATE`, `ALTER`, `DROP`, `INDEX`, `GRANT`, `SUPER`).
- **Prueba de bloqueo DDL:** El endpoint administrativo `POST api/index.php?recurso=estadisticas&accion=probar-ddl` intenta ejecutar `CREATE TABLE _prueba_ddl_bloqueada (id INT)` desde el usuario de aplicación para demostrar en vivo que la instrucción es rechazada por el motor de base de datos.

---

## 6. Instalación y Puesta en Marcha

1. Copiar `.env.example` a `.env` y ajustar credenciales y puerto (`DB_PORT=3307` en XAMPP MariaDB o `3306` según tu servidor).
2. Ejecutar en orden los scripts SQL con el usuario administrador (`root`):
   - `sql/01_schema.sql`
   - `sql/02_programacion_bd.sql`
   - `sql/03_seed_datos.sql`
   - `sql/04_permisos.sql`
3. Servir el proyecto con Apache/PHP (por ejemplo en `http://localhost/restaurante-titan-ia/`).

### Cuentas de Prueba Incluidas
- **Administrador:** `admin@titan.com` / `TitanAdmin123!`
- **Cliente:** `ana@ejemplo.com` / `Cliente123!`

---

## 7. Documentación Adicional

- Consulta [MANUAL_USUARIO.md](MANUAL_USUARIO.md) para ver la guía paso a paso de uso general y del panel de administrador.
