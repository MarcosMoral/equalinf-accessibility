package es.upm.fi.equalinf.saic.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

@Service
public class DatabaseMigrationService {

    @Value("${spring.datasource.url}")
    private String url;

    @Value("${spring.datasource.username}")
    private String username;

    @Value("${spring.datasource.password}")
    private String password;

    public String createDatabaseCopy(String newDatabaseName, String originalDatabaseName, String version) {
        try (Connection connection = DriverManager.getConnection(url, username, password);
             Statement statement = connection.createStatement()) {

            statement.executeUpdate("CREATE DATABASE " + newDatabaseName);
            statement.executeUpdate("SET FOREIGN_KEY_CHECKS = 0");

            // Copiar la estructura de cada tabla
            try (ResultSet tables = statement.executeQuery("SHOW TABLES FROM " + originalDatabaseName)) {
                while (tables.next()) {
                    String tableName = tables.getString(1);

                    String showCreateTableSQL = "SHOW CREATE TABLE " + originalDatabaseName + "." + tableName;
                    try (Statement ddlStatement = connection.createStatement();
                         ResultSet ddlResult = ddlStatement.executeQuery(showCreateTableSQL)) {

                        if (ddlResult.next()) {
                            String createTableDDL = ddlResult.getString(2);
                            createTableDDL = createTableDDL.replaceFirst("CREATE TABLE `" + tableName + "`",
                                    "CREATE TABLE `" + newDatabaseName + "`.`" + tableName + "`");

                            try (Statement createStatement = connection.createStatement()) {
                                createStatement.executeUpdate(createTableDDL);
                            }
                        }
                    }

                    if (tableName.equals("document_instance") || tableName.equals("linked_document_instance") || tableName.equals("evidence_instance")
                            || tableName.equals("linked_evidence_instance") || tableName.equals("indicator_instance")) {
                        continue;
                    }

                    // Copiar los datos (las estructuras) de la tabla
                    String copyDataSQL = "INSERT INTO " + newDatabaseName + "." + tableName +
                            " SELECT * FROM " + originalDatabaseName + "." + tableName;

                    try (Statement copyStatement = connection.createStatement()) {
                        copyStatement.executeUpdate(copyDataSQL);
                    }
                }
            }

            // Copiar los triggers de la base de datos original
            try (ResultSet triggers = statement.executeQuery("SHOW TRIGGERS FROM " + originalDatabaseName)) {
                while (triggers.next()) {
                    String triggerName = triggers.getString("Trigger");
                    String triggerEvent = triggers.getString("Event");
                    String triggerTiming = triggers.getString("Timing");
                    String triggerTable = triggers.getString("Table");
                    String triggerStatement = triggers.getString("Statement");
                    String createTriggerSQL = "CREATE TRIGGER `" + newDatabaseName + "`.`" + triggerName + "` " +
                            triggerTiming + " " + triggerEvent + " ON `" + newDatabaseName + "`.`" + triggerTable + "` " +
                            "FOR EACH ROW " + triggerStatement;

                    try (Statement triggerStatementStmt = connection.createStatement()) {
                        triggerStatementStmt.executeUpdate(createTriggerSQL);
                    }
                }
            }
            statement.executeUpdate("SET FOREIGN_KEY_CHECKS = 1");

            // Actualizar el estado y la versión de la entrada en dbstate
            String updateStateSQL = "UPDATE " + newDatabaseName + ".dbstate SET state = 'Abierto', version = '" + version + "' WHERE id = 1";
            try (Statement updateStatement = connection.createStatement()) {
                updateStatement.executeUpdate(updateStateSQL);
            }

            // Actualizar el valor de possible_value para el atributo 'YY-ZZ'
            int currentYear = java.time.Year.now().getValue();
            String newPossibleValue = currentYear + "-" + String.valueOf((currentYear + 1) % 100);
            String updatePossibleValueSQL = "UPDATE " + newDatabaseName + ".possible_value pv " +
                    "JOIN " + newDatabaseName + ".attribute a ON pv.attribute_id = a.id " +
                    "SET pv.value = '" + newPossibleValue + "' " +
                    "WHERE a.coding = 'YY-ZZ'";

            try (Statement updatePossibleValueStatement = connection.createStatement()) {
                updatePossibleValueStatement.executeUpdate(updatePossibleValueSQL);
            }

            return "Base de datos " + newDatabaseName + " duplicada exitosamente.";
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al crear la base de datos: " + e.getMessage();
        }
    }

}