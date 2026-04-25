Prueba Técnica - Fullstack (Node.js + React)
Tecnologías utilizadas

Backend
- Node.js
- Express
- PostgreSQL
- TypeScript

Frontend
- React
- TypeScript
- TailwindCSS
- Toastify
- react-router-dom

Base de datos 
-Postgrest Sql
- Script
CREATE TABLE roles (
   id SERIAL PRIMARY KEY, 
   nombre VARCHAR(50) NOT NULL
   
);

INSERT INTO roles (nombre) VALUES
('ADMIN'),
('USER');


CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    identificacion VARCHAR(10) NOT NULL UNIQUE,
    username VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'ACTIVO',
    role_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_role
        FOREIGN KEY (role_id)
        REFERENCES roles(id)
);




CREATE TABLE sessions (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    fecha_inicio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_fin TIMESTAMP,
    intentos_fallidos INT DEFAULT 0,

    CONSTRAINT fk_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);

ALTER TABLE users ADD COLUMN intentos INT DEFAULT 0;
