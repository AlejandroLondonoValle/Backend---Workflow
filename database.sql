-- Active: 1774471332863@@bttzb6nkkpikfhwn6d59-mysql.services.clever-cloud.com@3306@bttzb6nkkpikfhwn6d59

CREATE TABLE categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  description VARCHAR(500) NOT NULL,
  completed TINYINT(1) NOT NULL DEFAULT 0,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  priority ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
  categoryId INT UNSIGNED NOT NULL,
  CONSTRAINT fk_tasks_categories
    FOREIGN KEY (categoryId)
    REFERENCES categories(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);

INSERT INTO categories (name) VALUES
  ('Estudio'),
  ('Trabajo'),
  ('Personal'),
  ('Hogar');

INSERT INTO tasks (title, description, completed, priority, categoryId) VALUES
  (
    'Preparar sustentación del proyecto',
    'Revisar el flujo del CRUD, practicar la explicación de la arquitectura y confirmar que la app cargue correctamente.',
    0,
    'high',
    1
  ),
  (
    'Diseñar tarjetas del dashboard',
    'Organizar el resumen visual de tareas totales, pendientes y completadas con una interfaz limpia y responsive.',
    0,
    'medium',
    2
  ),
  (
    'Actualizar lista de compras',
    'Agregar los productos pendientes para el fin de semana y separar los artículos de aseo del mercado.',
    1,
    'low',
    4
  ),
  (
    'Enviar avances al instructor',
    'Compartir capturas del frontend, explicar el uso de React Router y mencionar el endpoint de Swagger.',
    1,
    'high',
    2
  );
