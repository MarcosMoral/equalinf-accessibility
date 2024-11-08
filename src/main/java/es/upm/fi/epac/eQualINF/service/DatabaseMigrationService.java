package es.upm.fi.epac.eQualINF.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Service;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

@Service
public class DatabaseMigrationService {

    @Value("${default.datasource.url}")
    private String databaseUrl;

    private String baseDatabaseName;

    @Bean
    public void init() {
        // Extrae el nombre de la base de datos actual desde la URL
        String[] parts = databaseUrl.split("/");
        baseDatabaseName = parts[parts.length - 1];
    }

    public String createDatabaseCopy(String newDatabaseName) {
        try (Connection connection = DriverManager.getConnection(databaseUrl, "admin", "asdf1234");
             Statement statement = connection.createStatement()) {

            // Crear la nueva base de datos
            statement.executeUpdate("CREATE DATABASE " + newDatabaseName);

            // Copiar todas las tablas de la base de datos actual
            try (ResultSet tables = statement.executeQuery("SHOW TABLES FROM " + baseDatabaseName)) {
                while (tables.next()) {
                    String tableName = tables.getString(1);

                    // Ejecutar la instrucción para copiar cada tabla
                    String copyTableSQL = "CREATE TABLE " + newDatabaseName + "." + tableName +
                            " AS SELECT * FROM " + baseDatabaseName + "." + tableName;

                    // Usa un nuevo Statement para la copia de la tabla
                    try (Statement copyStatement = connection.createStatement()) {
                        copyStatement.executeUpdate(copyTableSQL);
                    }
                }
            }

            // Copiar todos los triggers de la base de datos actual
            try (ResultSet triggers = statement.executeQuery("SHOW TRIGGERS FROM " + baseDatabaseName)) {
                while (triggers.next()) {
                    String triggerName = triggers.getString("Trigger");
                    String triggerEvent = triggers.getString("Event");
                    String triggerTiming = triggers.getString("Timing");
                    String triggerTable = triggers.getString("Table");
                    String triggerStatement = triggers.getString("Statement");

                    // Construir SQL para recrear el trigger en la nueva base de datos
                    String createTriggerSQL = "CREATE TRIGGER " + newDatabaseName + "." + triggerName +
                            " " + triggerTiming + " " + triggerEvent +
                            " ON " + newDatabaseName + "." + triggerTable +
                            " FOR EACH ROW " + triggerStatement;

                    // Ejecutar la instrucción para crear el trigger
                    try (Statement triggerStatementStmt = connection.createStatement()) {
                        triggerStatementStmt.executeUpdate(createTriggerSQL);
                    }
                }
            }

            return "Base de datos " + newDatabaseName + " duplicada exitosamente.";
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al crear la base de datos: " + e.getMessage();
        }
    }

}