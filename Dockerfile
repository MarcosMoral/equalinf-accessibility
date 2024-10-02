FROM mysql:8.0

# Copiar el archivo .sql en el contenedor
COPY ./pac_db.sql /docker-entrypoint-initdb.d/

# Opcional: configurar variables de entorno de MySQL para crear una base de datos
ENV MYSQL_DATABASE $MYSQL_DATABASE
ENV MYSQL_ROOT_PASSWORD $MYSQL_ROOT_PASSWORD