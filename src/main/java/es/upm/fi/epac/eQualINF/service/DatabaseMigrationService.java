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

    public String createDatabaseCopy(String newDatabaseName, String originalDatabaseName) {
        try (Connection connection = DriverManager.getConnection("jdbc:mysql://localhost:3306", "admin", "asdf1234");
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

                    // Copiar los datos de la tabla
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

            return "Base de datos " + newDatabaseName + " duplicada exitosamente.";
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al crear la base de datos: " + e.getMessage();
        }
    }

}