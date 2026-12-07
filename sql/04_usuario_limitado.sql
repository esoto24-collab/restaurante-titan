
CREATE USER IF NOT EXISTS 'titan_app'@'localhost' IDENTIFIED BY 'TitanApp_2026!';

GRANT SELECT, INSERT, UPDATE, DELETE, EXECUTE
  ON restaurante_titan.*
  TO 'titan_app'@'localhost';

FLUSH PRIVILEGES;