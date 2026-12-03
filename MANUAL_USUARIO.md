# Manual de Usuario — Restaurante Titán

## 1. Uso General del Sitio (Clientes)

### 1.1 Inicio y Exploración del Menú
1. Al entrar al sitio verás la portada principal y las categorías disponibles (**Pizza, Hamburguesa, Sushi, Papas, Boneless, Alitas**), cada una mostrando cuántos platillos hay registrados.
2. Haz clic en el botón **Ordenar** o en cualquier tarjeta de categoría para ir al **Menú Titánico**.
3. Puedes filtrar los platillos usando los botones de categoría en la parte superior del menú.

### 1.2 Registro e Inicio de Sesión
1. Haz clic en **Crear Cuenta** (en la barra superior o en el menú lateral).
2. Llena tus datos: nombre completo, correo electrónico, fecha de nacimiento, teléfono y contraseña (entre 8 y 64 caracteres).
3. Si ya tienes cuenta, selecciona **Iniciar Sesión** e ingresa tu correo y contraseña.
4. Para cambiar entre tema claro y oscuro, utiliza el ícono de luna/sol en la barra superior o en el menú lateral.

### 1.3 Armar y Confirmar un Pedido
1. En el **Menú Titánico**, presiona **Añadir** en los platillos que desees.
2. En computadora verás el resumen **Tu Pedido** del lado derecho; en móvil aparecerá la barra inferior con el botón **Ver detalles**.
3. Ajusta cantidades con `+` y `-` o vacía el carrito con el ícono de basura. El sistema valida que no excedas el stock disponible.
4. Presiona **Comprar** (o **Confirmar pedido** en móvil). Debes haber iniciado sesión para completar la compra.
5. Al confirmarse el pedido, el stock se actualiza automáticamente en la base de datos y podrás ver tu ticket en tu perfil.

### 1.4 Perfil y Tickets de Compra
1. Haz clic en el ícono de **Perfil** en la barra superior o en el menú lateral.
2. En el panel izquierdo puedes ver tus datos, **Editar** tu información, **Borrar** tu perfil o **Cerrar sesión**.
3. En la sección **Pedidos** aparecen tus compras realizadas; haz clic en cualquier tarjeta para abrir el ticket detallado con productos, cantidades, precios y estado.

---

## 2. Panel de Administrador (Estadísticas)

El acceso al panel administrativo está restringido a usuarios con rol `admin`.

### 2.1 Acceso al Panel
1. Inicia sesión con una cuenta de administrador (por ejemplo `admin@titan.com`).
2. Aparecerá la opción **Estadísticas** en la barra de navegación y en el menú lateral.

### 2.2 Métricas Generales
En la parte superior se muestran cuatro tarjetas obtenidas en tiempo real desde la base de datos:
- **Comidas:** Cantidad total de platillos en el catálogo.
- **Pedidos:** Número total de órdenes registradas.
- **Usuarios:** Total de cuentas registradas.
- **Ganancias:** Suma monetaria de los pedidos activos.

### 2.3 Gestión del Catálogo de Comidas
- **Buscar:** Usa la barra de búsqueda para filtrar platillos por nombre, categoría o descripción.
- **Agregar comida:** Presiona el botón amarillo `+`, llena nombre, descripción, precio, stock, categoría e imagen (URL o archivo local de hasta 2 MB) y guarda.
- **Editar comida:** Presiona **Editar** en cualquier platillo para modificar sus datos o actualizar su stock.
- **Eliminar comida:** Presiona **Borrar** y confirma en el diálogo emergente. Todas las altas, ediciones y bajas quedan registradas en la bitácora de auditoría en la base de datos.
