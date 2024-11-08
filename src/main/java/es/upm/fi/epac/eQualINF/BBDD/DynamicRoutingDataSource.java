package es.upm.fi.epac.eQualINF.BBDD;

import org.springframework.jdbc.datasource.lookup.AbstractRoutingDataSource;

public class DynamicRoutingDataSource extends AbstractRoutingDataSource {
    @Override
    protected Object determineCurrentLookupKey() {
        // Recupera el nombre de la base de datos configurado en el contexto
        return DatabaseContext.getCurrentDatabase();
    }
}
