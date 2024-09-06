CREATE DATABASE pac_db;
USE pac_db;

CREATE USER 'admin'@'localhost' IDENTIFIED BY 'asdf1234';
GRANT ALL ON pac_db.* TO 'admin'@'localhost';

CREATE TABLE IF NOT EXISTS user (
	userID INT UNIQUE NOT NULL AUTO_INCREMENT,
	userName VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('Usuario', 'Administrador', 'Super-Administrador') NOT NULL DEFAULT 'Usuario',
	PRIMARY KEY (userID)
);

INSERT INTO user (userName, email, password, role) VALUES ('shaowei.weng','shaowei.weng@alumnos.upm.es', 'shaowei.weng', 'Super-Administrador');
INSERT INTO user (userName, email, password, role) VALUES('j.barambones', 'j.barambones@upm.es', 'j.barambones', 'Administrador');
INSERT INTO user (userName, email, password, role) VALUES('calidad.etsiinf', 'calidad.etsiinf@upm.es', 'calidad.etsiinf', 'Administrador');
INSERT INTO user (userName, email, password, role) VALUES('araceli.jimenez', 'araceli.jimenez@upm.es', 'araceli.jimenez', 'Administrador');
INSERT INTO user (userName, email, password, role) VALUES ('marcos.morales04', 'marcos.morales04@alumnos.upm.es', 'marcos.morales04', 'Super-Administrador');