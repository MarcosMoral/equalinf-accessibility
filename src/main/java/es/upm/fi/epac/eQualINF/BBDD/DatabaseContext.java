package es.upm.fi.epac.eQualINF.BBDD;

public class DatabaseContext {
    private static String CONTEXT;

    public static void setCurrentDatabase(String databaseName) {
        CONTEXT = databaseName;
    }

    public static String getCurrentDatabase() {
        return CONTEXT;
    }

    public static void clear() {
        CONTEXT = null;
    }
}