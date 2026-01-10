package es.upm.fi.equalinf.saic.BBDD;

public class DatabaseContext {
    private static final ThreadLocal<String> CONTEXT = new ThreadLocal<>();

    public static void setCurrentDatabase(String databaseName) {
        CONTEXT.set(databaseName);
    }

    public static String getCurrentDatabase() {
        return CONTEXT.get();
    }

    public static void clear() {
        CONTEXT.remove();
    }
}
