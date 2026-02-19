CREATE DATABASE IF NOT EXISTS equalinf_db_2024_2025
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;
USE equalinf_db_2024_2025;

-- Asegura que la conexión usa utf8mb4
SET NAMES 'utf8mb4';
SET CHARACTER SET utf8mb4;
SET character_set_connection=utf8mb4;

CREATE USER IF NOT EXISTS 'admin'@'%' IDENTIFIED BY 'asdf1234';
GRANT ALL PRIVILEGES ON *.* TO 'admin'@'%' WITH GRANT OPTION;

CREATE TABLE IF NOT EXISTS user (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('Usuario', 'Administrador', 'Super-Administrador') NOT NULL DEFAULT 'Usuario',
    PRIMARY KEY (id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS unit (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    unit_name VARCHAR(100) NOT NULL UNIQUE,
    responsible_id INT NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (responsible_id) 
        REFERENCES user(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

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
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS process (
	id INT UNIQUE NOT NULL AUTO_INCREMENT,
    type ENUM('Estratégico', 'Clave', 'Soporte') NOT NULL,
	coding VARCHAR(50) NOT NULL UNIQUE,
    process_name VARCHAR(255) NOT NULL,
    responsible_unit_id INT NOT NULL,
    version VARCHAR(50) NOT NULL,
    approval_date DATE NOT NULL, 
    is_subprocess BOOLEAN NOT NULL,
    process_father_id INT,
    hidden BOOLEAN DEFAULT FALSE,
	PRIMARY KEY (id),
	FOREIGN KEY (responsible_unit_id) 
        REFERENCES unit(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
	FOREIGN KEY (process_father_id) 
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS document (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    type ENUM('Documento', 'Enlace web') NOT NULL,
    coding VARCHAR(255),
    document_name VARCHAR(255) NOT NULL,
    description TEXT,
    responsible_update_id INT NOT NULL,
    process_id INT NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (responsible_update_id)
        REFERENCES unit(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
	FOREIGN KEY (process_id) 
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

DELIMITER //

CREATE TRIGGER check_coding_before_insert
BEFORE INSERT ON document
FOR EACH ROW
BEGIN
    IF NEW.type = 'Documento' THEN
        IF NEW.coding IS NULL OR NEW.coding = '' THEN
            SIGNAL SQLSTATE '45000' 
            SET MESSAGE_TEXT = 'La codificación no puede estar vacia';
        END IF;
        IF (SELECT COUNT(*) FROM document WHERE coding = NEW.coding) > 0 THEN
            SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'La codificación ya existe';
        END IF;
    END IF;
END //

DELIMITER ;

ALTER TABLE document
ADD CONSTRAINT unique_web_link_name 
UNIQUE (type, document_name);

CREATE TABLE IF NOT EXISTS document_instance (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    type ENUM('Fichero', 'Enlace') NOT NULL,
    coding VARCHAR(255),
    document_name VARCHAR(255) NOT NULL,
    responsible_update_id INT NOT NULL,
    process_id INT NOT NULL,
    modified_date DATE,
    path TEXT,
    valid BOOLEAN NOT NULL,
    omission_reason TEXT,
    PRIMARY KEY (id),
    FOREIGN KEY (responsible_update_id)
        REFERENCES unit (id)
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
    FOREIGN KEY (process_id)
        REFERENCES process (id)
        ON DELETE CASCADE 
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS linked_document (
    process_id INT NOT NULL,
    document_id INT NOT NULL,
    PRIMARY KEY (process_id, document_id),
    FOREIGN KEY (process_id)
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (document_id)
        REFERENCES document(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS linked_document_instance (
    process_id INT NOT NULL,
    document_instance_id INT NOT NULL,
    PRIMARY KEY (process_id, document_instance_id),
    FOREIGN KEY (process_id)
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (document_instance_id)
        REFERENCES document_instance(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS evidence (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    coding VARCHAR(255) NOT NULL UNIQUE,
    evidence_name VARCHAR(255) NOT NULL,
    description TEXT,
    process_id INT NOT NULL,
    PRIMARY KEY (id),
	FOREIGN KEY (process_id) 
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS evidence_instance (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    coding VARCHAR(255) NOT NULL UNIQUE,
    evidence_name VARCHAR(255) NOT NULL,
    process_id INT NOT NULL,
    modified_date DATE,
    path TEXT,
    valid BOOLEAN NOT NULL,
    omission_reason TEXT,
    PRIMARY KEY (id),
    FOREIGN KEY (process_id)
        REFERENCES process (id)
        ON DELETE CASCADE 
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS linked_evidence (
    process_id INT NOT NULL,
    evidence_id INT NOT NULL,
    PRIMARY KEY (process_id, evidence_id),
    FOREIGN KEY (process_id) 
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (evidence_id) 
        REFERENCES evidence(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS linked_evidence_instance (
    process_id INT NOT NULL,
    evidence_instance_id INT NOT NULL,
    PRIMARY KEY (process_id, evidence_instance_id),
    FOREIGN KEY (process_id) 
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (evidence_instance_id) 
        REFERENCES evidence_instance(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS origin (
    origin_name VARCHAR(255) UNIQUE NOT NULL,
    PRIMARY KEY (origin_name)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS indicator_group (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    coding VARCHAR(255) NOT NULL UNIQUE,
    indicator_group_name VARCHAR(255) NOT NULL,
    process_id INT NOT NULL,
    origin VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
	FOREIGN KEY (process_id) 
        REFERENCES process(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
	FOREIGN KEY (origin) 
        REFERENCES origin(origin_name)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS indicator (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    coding VARCHAR(255) NOT NULL UNIQUE,
    indicator_name VARCHAR(255) NOT NULL,
    description TEXT,
    calc_method VARCHAR(255) NOT NULL,
    period VARCHAR(255) NOT NULL,
    type ENUM('Numérico', 'Porcentaje', 'Booleano', 'Texto plano') NOT NULL,
    standard VARCHAR(50) NOT NULL,
    indicator_group_id INT NOT NULL,
    optional BOOLEAN DEFAULT TRUE NOT NULL,
    PRIMARY KEY (id),
	FOREIGN KEY (indicator_group_id) 
        REFERENCES indicator_group(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS indicator_instance (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    coding VARCHAR(255) NOT NULL UNIQUE,
    indicator_name VARCHAR(255) NOT NULL,
    description TEXT,
    calc_method VARCHAR(255) NOT NULL,
    period VARCHAR(255) NOT NULL,
    type ENUM('Numérico', 'Porcentaje', 'Booleano', 'Texto plano') NOT NULL,
    standard VARCHAR(50) NOT NULL,
    indicator_group_id INT NOT NULL,
    modified_date DATE,
    field TEXT,
    valid BOOLEAN NOT NULL,
	optional BOOLEAN DEFAULT TRUE NOT NULL,
    enable BOOLEAN DEFAULT TRUE NOT NULL,
    omission_reason TEXT,
    PRIMARY KEY (id),
	FOREIGN KEY (indicator_group_id) 
        REFERENCES indicator_group(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS attribute (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    coding VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    position INT NOT NULL,
    PRIMARY KEY (id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS possible_value (
	id INT UNIQUE NOT NULL AUTO_INCREMENT,
    value VARCHAR(255) UNIQUE NOT NULL,
    attribute_id INT NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (attribute_id) 
        REFERENCES attribute(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS docs_have_attribs (
    document_id INT NOT NULL,
    attribute_id INT NOT NULL,
    PRIMARY KEY (document_id, attribute_id),
    FOREIGN KEY (document_id) 
        REFERENCES document(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (attribute_id)
        REFERENCES attribute(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS evis_have_attribs (
    evidence_id INT NOT NULL,
    attribute_id INT NOT NULL,
    PRIMARY KEY (evidence_id, attribute_id),
    FOREIGN KEY (evidence_id) 
        REFERENCES evidence(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (attribute_id)
        REFERENCES attribute(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS inds_group_have_attribs (
    indicator_group_id INT NOT NULL,
    attribute_id INT NOT NULL,
    PRIMARY KEY (indicator_group_id, attribute_id),
    FOREIGN KEY (indicator_group_id) 
        REFERENCES indicator_group(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (attribute_id)
        REFERENCES attribute(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS dbstate (
	id INT UNIQUE NOT NULL AUTO_INCREMENT,
    state ENUM('Abierto', 'En curso', 'Cerrado') NOT NULL,
    version VARCHAR(50) NOT NULL,
    PRIMARY KEY (id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO dbstate (id, state, version) VALUES (1, 'Abierto','0');

INSERT INTO attribute (coding, description, position) 
VALUES ('YY-ZZ', 'curso académico', 1);

INSERT INTO possible_value (value, attribute_id) 
VALUES ('2024-25', (SELECT id FROM attribute WHERE coding = 'YY-ZZ'));

INSERT INTO origin (origin_name) VALUES ('Observatorio Académico de la UPM');
INSERT INTO origin (origin_name) VALUES ('Unidad de Calidad de Rectorado UPM');
INSERT INTO origin (origin_name) VALUES ('Responsable del título');
INSERT INTO origin (origin_name) VALUES ('Unidad Técnica de Calidad');
INSERT INTO origin (origin_name) VALUES ('Observatorio Académico de la UPM – Encuesta de satisfacción de estudiantado');
INSERT INTO origin (origin_name) VALUES ('Observatorio Académico de la UPM – Encuesta de inserción laboral de estudiantado');
INSERT INTO origin (origin_name) VALUES ('Observatorio Académico de la UPM – Encuesta de perfil de ingreso de estudiantado');
INSERT INTO origin (origin_name) VALUES ('Comisión Académica del Programa de Doctorado');
INSERT INTO origin (origin_name) VALUES ('Observatorio Académico de la UPM – Encuesta de satisfacción de PDI');
INSERT INTO origin (origin_name) VALUES ('Observatorio Académico de la UPM – Encuesta de satisfacción de PTGAS');
INSERT INTO origin (origin_name) VALUES ('Responsable de estudiantes de grados del Centro');
INSERT INTO origin (origin_name) VALUES ('Responsable de estudiantes de másteres del Centro');
INSERT INTO origin (origin_name) VALUES ('Coordinación de los títulos de máster');
INSERT INTO origin (origin_name) VALUES ('Coordinación de prácticas académicas externas del Centro');
INSERT INTO origin (origin_name) VALUES ('Responsable de relaciones internacionales del Centro');
INSERT INTO origin (origin_name) VALUES ('Responsable de los estudios de doctorado del Centro');
INSERT INTO origin (origin_name) VALUES ('Escuela Internacional de Doctorado');
INSERT INTO origin (origin_name) VALUES ('Responsable de relaciones con empresas del Centro');
INSERT INTO origin (origin_name) VALUES ('Responsable de los programas de máster del Centro');
INSERT INTO origin (origin_name) VALUES ('Coordinación del Programa de Doctorado');
INSERT INTO origin (origin_name) VALUES ('Responsable de gestión de personal del Centro');