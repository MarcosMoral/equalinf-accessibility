CREATE DATABASE pac_db;
USE pac_db;

CREATE USER 'admin'@'localhost' IDENTIFIED BY 'asdf1234';
GRANT ALL ON pac_db.* TO 'admin'@'localhost';

CREATE TABLE IF NOT EXISTS user (
	id INT UNIQUE NOT NULL AUTO_INCREMENT,
	username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('Usuario', 'Administrador', 'Super-Administrador') NOT NULL DEFAULT 'Usuario',
	PRIMARY KEY (id)
);

