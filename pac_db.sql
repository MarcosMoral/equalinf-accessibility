CREATE DATABASE IF NOT EXISTS pac_db;
USE pac_db;

CREATE USER IF NOT EXISTS 'admin'@'localhost' IDENTIFIED BY 'asdf1234';
GRANT ALL ON pac_db.* TO 'admin'@'localhost';

DROP TABLE IF EXISTS user_belongs_to_unit;
DROP TABLE IF EXISTS unit;
DROP TABLE IF EXISTS user;

DROP TABLE IF EXISTS subprocess;
DROP TABLE IF EXISTS process;

CREATE TABLE IF NOT EXISTS user (
	id INT UNIQUE NOT NULL AUTO_INCREMENT,
	username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('Usuario', 'Administrador', 'Super-Administrador') NOT NULL DEFAULT 'Usuario',
	PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS unit (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    unit_name VARCHAR(100) NOT NULL UNIQUE,
    responsible_id INT NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (responsible_id) 
        REFERENCES user(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

# Tabla de la relacion n:n entre unidad y usuario
CREATE TABLE IF NOT EXISTS user_belongs_to_unit (
    user_id INT NOT NULL,
    unit_id INT NOT NULL,
    PRIMARY KEY (user_id, unit_id),
    FOREIGN KEY (user_id) 
		REFERENCES user (id)
		ON DELETE CASCADE
        ON UPDATE CASCADE,	
    FOREIGN KEY (unit_id) 
		REFERENCES unit (id)
		ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS process (
	id INT UNIQUE NOT NULL AUTO_INCREMENT,
    type ENUM('Estratégico', 'Clave', 'Soporte') NOT NULL,
	coding VARCHAR(50) NOT NULL UNIQUE,
    process_name VARCHAR(255) NOT NULL,
    responsible_unit_id INT NOT NULL,
    version INT NOT NULL,
    approval_date DATE NOT NULL, 
	PRIMARY KEY (id),
	FOREIGN KEY (responsible_unit_id) 
        REFERENCES unit(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS subprocess (
	id INT UNIQUE NOT NULL AUTO_INCREMENT,
    process_father_id INT NOT NULL,
    type ENUM('Estratégico', 'Clave', 'Soporte') NOT NULL,
	coding VARCHAR(50) NOT NULL UNIQUE,
    process_name VARCHAR(255) NOT NULL,
    responsible_unit_id INT NOT NULL,
    version INT NOT NULL,
    approval_date DATE NOT NULL, 
	PRIMARY KEY (id),
	FOREIGN KEY (responsible_unit_id)
        REFERENCES unit(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
	FOREIGN KEY (process_father_id) 
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
	FOREIGN KEY (type) 
        REFERENCES process(type)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
