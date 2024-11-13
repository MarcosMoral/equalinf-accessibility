package es.upm.fi.epac.eQualINF.config;

import es.upm.fi.epac.eQualINF.BBDD.DynamicRoutingDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.core.env.Environment;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.orm.jpa.vendor.HibernateJpaVendorAdapter;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import javax.sql.DataSource;
import java.util.HashMap;
import java.util.Map;

@Configuration
@EnableTransactionManagement
@EnableJpaRepositories(basePackages = {"es.upm.fi.epac.eQualINF.repository"})
public class RoutingConfig {

    @Autowired
    private Environment env;

    @Bean
    @Primary
    public DataSource dataSource() {

        DynamicRoutingDataSource routingDataSource = new DynamicRoutingDataSource();
        Map<Object, Object> dataSourceMap = new HashMap<>();
        DataSource bbdd2025DataSource = bbdd2025DataSource();
        DataSource defaultDataSource = defaultDataSource();
        dataSourceMap.put("pac_db_2024_2025", defaultDataSource);
        dataSourceMap.put("pac_db_2025_2026", bbdd2025DataSource);
        routingDataSource.setTargetDataSources(dataSourceMap);
        routingDataSource.setDefaultTargetDataSource(defaultDataSource);

        return routingDataSource;
    }

    @Bean
    public DataSource defaultDataSource() {
        DriverManagerDataSource dataSource = new DriverManagerDataSource();
        dataSource.setUrl(env.getProperty("default.datasource.url"));
        dataSource.setUsername(env.getProperty("default.datasource.username"));
        dataSource.setPassword(env.getProperty("default.datasource.password"));
        dataSource.setDriverClassName(env.getProperty("default.datasource.driver-class-name"));
        return dataSource;
    }

    @Bean
    public DataSource bbdd2025DataSource() {
        DriverManagerDataSource dataSource = new DriverManagerDataSource();
        dataSource.setUrl(env.getProperty("bbdd2025.datasource.url"));
        dataSource.setUsername(env.getProperty("bbdd2025.datasource.username"));
        dataSource.setPassword(env.getProperty("bbdd2025.datasource.password"));
        dataSource.setDriverClassName(env.getProperty("bbdd2025.datasource.driver-class-name"));
        return dataSource;
    }

    @Bean
    public LocalContainerEntityManagerFactoryBean entityManagerFactory() {
        LocalContainerEntityManagerFactoryBean em = new LocalContainerEntityManagerFactoryBean();
        em.setDataSource(dataSource());
        em.setPackagesToScan("es.upm.fi.epac.eQualINF.model");

        em.setJpaVendorAdapter(new HibernateJpaVendorAdapter());

        Map<String, Object> properties = new HashMap<>();
        properties.put("hibernate.hbm2ddl.auto", env.getProperty("default.jpa.hibernate.ddl-auto"));
        properties.put("hibernate.show-sql", env.getProperty("default.jpa.show-sql"));

        em.setJpaPropertyMap(properties);

        return em;
    }

    @Bean
    public PlatformTransactionManager transactionManager() {
        JpaTransactionManager transactionManager = new JpaTransactionManager();
        transactionManager.setEntityManagerFactory(entityManagerFactory().getObject());
        return transactionManager;
    }
}