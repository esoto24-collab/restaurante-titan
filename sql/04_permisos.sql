-- Usuario limitado solo para la app web (sin permisos DDL)
CREATE USER IF NOT EXISTS 'titan_app'@'localhost' IDENTIFIED BY 'TitanApp_2026!';
CREATE USER IF NOT EXISTS 'titan_app'@'127.0.0.1' IDENTIFIED BY 'TitanApp_2026!';

REVOKE ALL PRIVILEGES, GRANT OPTION FROM 'titan_app'@'localhost';
REVOKE ALL PRIVILEGES, GRANT OPTION FROM 'titan_app'@'127.0.0.1';

GRANT SELECT, INSERT, UPDATE, DELETE, EXECUTE
  ON restaurante_titan.*
  TO 'titan_app'@'localhost';

GRANT SELECT, INSERT, UPDATE, DELETE, EXECUTE
  ON restaurante_titan.*
  TO 'titan_app'@'127.0.0.1';

FLUSH PRIVILEGES;
