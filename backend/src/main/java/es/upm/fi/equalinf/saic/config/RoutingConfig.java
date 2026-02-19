package es.upm.fi.equalinf.saic.config;

import es.upm.fi.equalinf.saic.BBDD.DynamicRoutingDataSource;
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
@EnableJpaRepositories(basePackages = {"es.upm.fi.equalinf.saic.repository"})
public class RoutingConfig {

    @Autowired
    private Environment env;

    @Bean
    @Primary
    public DataSource dataSource() {

        DynamicRoutingDataSource routingDataSource = new DynamicRoutingDataSource();
        Map<Object, Object> dataSourceMap = new HashMap<>();

        DataSource defaultDataSource = defaultDataSource();
        dataSourceMap.put("equalinf_db_2024_2025", defaultDataSource);

        dataSourceMap.put("equalinf_db_2025_2026", bbdd2025DataSource());
        dataSourceMap.put("equalinf_db_2026_2027", bbdd2026DataSource());
        dataSourceMap.put("equalinf_db_2027_2028", bbdd2027DataSource());
        dataSourceMap.put("equalinf_db_2028_2029", bbdd2028DataSource());
        dataSourceMap.put("equalinf_db_2029_2030", bbdd2029DataSource());
        dataSourceMap.put("equalinf_db_2030_2031", bbdd2030DataSource());
        dataSourceMap.put("equalinf_db_2031_2032", bbdd2031DataSource());
        dataSourceMap.put("equalinf_db_2032_2033", bbdd2032DataSource());
        dataSourceMap.put("equalinf_db_2033_2034", bbdd2033DataSource());
        dataSourceMap.put("equalinf_db_2034_2035", bbdd2034DataSource());
        dataSourceMap.put("equalinf_db_2035_2036", bbdd2035DataSource());
        dataSourceMap.put("equalinf_db_2036_2037", bbdd2036DataSource());
        dataSourceMap.put("equalinf_db_2037_2038", bbdd2037DataSource());
        dataSourceMap.put("equalinf_db_2038_2039", bbdd2038DataSource());
        dataSourceMap.put("equalinf_db_2039_2040", bbdd2039DataSource());
        dataSourceMap.put("equalinf_db_2040_2041", bbdd2040DataSource());
        dataSourceMap.put("equalinf_db_2041_2042", bbdd2041DataSource());
        dataSourceMap.put("equalinf_db_2042_2043", bbdd2042DataSource());
        dataSourceMap.put("equalinf_db_2043_2044", bbdd2043DataSource());
        dataSourceMap.put("equalinf_db_2044_2045", bbdd2044DataSource());
        dataSourceMap.put("equalinf_db_2045_2046", bbdd2045DataSource());
        dataSourceMap.put("equalinf_db_2046_2047", bbdd2046DataSource());
        dataSourceMap.put("equalinf_db_2047_2048", bbdd2047DataSource());
        dataSourceMap.put("equalinf_db_2048_2049", bbdd2048DataSource());
        dataSourceMap.put("equalinf_db_2049_2050", bbdd2049DataSource());
        dataSourceMap.put("equalinf_db_2050_2051", bbdd2050DataSource());
        dataSourceMap.put("equalinf_db_2051_2052", bbdd2051DataSource());
        dataSourceMap.put("equalinf_db_2052_2053", bbdd2052DataSource());
        dataSourceMap.put("equalinf_db_2053_2054", bbdd2053DataSource());
        dataSourceMap.put("equalinf_db_2054_2055", bbdd2054DataSource());
        dataSourceMap.put("equalinf_db_2055_2056", bbdd2055DataSource());

        routingDataSource.setTargetDataSources(dataSourceMap);
        routingDataSource.setDefaultTargetDataSource(defaultDataSource);

        return routingDataSource;
    }

    @Bean
    public DataSource defaultDataSource() {
        return createDataSource("default");
    }

    @Bean
    public DataSource bbdd2025DataSource() {
        return createDataSource("bbdd2025");
    }

    @Bean
    public DataSource bbdd2026DataSource() {
        return createDataSource("bbdd2026");
    }

    @Bean
    public DataSource bbdd2027DataSource() {
        return createDataSource("bbdd2027");
    }

    @Bean
    public DataSource bbdd2028DataSource() {
        return createDataSource("bbdd2028");
    }

    @Bean
    public DataSource bbdd2029DataSource() {
        return createDataSource("bbdd2029");
    }

    @Bean
    public DataSource bbdd2030DataSource() {
        return createDataSource("bbdd2030");
    }

    @Bean
    public DataSource bbdd2031DataSource() {
        return createDataSource("bbdd2031");
    }

    @Bean
    public DataSource bbdd2032DataSource() {
        return createDataSource("bbdd2032");
    }

    @Bean
    public DataSource bbdd2033DataSource() {
        return createDataSource("bbdd2033");
    }

    @Bean
    public DataSource bbdd2034DataSource() {
        return createDataSource("bbdd2034");
    }

    @Bean
    public DataSource bbdd2035DataSource() {
        return createDataSource("bbdd2035");
    }

    @Bean
    public DataSource bbdd2036DataSource() {
        return createDataSource("bbdd2036");
    }

    @Bean
    public DataSource bbdd2037DataSource() {
        return createDataSource("bbdd2037");
    }

    @Bean
    public DataSource bbdd2038DataSource() {
        return createDataSource("bbdd2038");
    }

    @Bean
    public DataSource bbdd2039DataSource() {
        return createDataSource("bbdd2039");
    }

    @Bean
    public DataSource bbdd2040DataSource() {
        return createDataSource("bbdd2040");
    }

    @Bean
    public DataSource bbdd2041DataSource() {
        return createDataSource("bbdd2041");
    }

    @Bean
    public DataSource bbdd2042DataSource() {
        return createDataSource("bbdd2042");
    }

    @Bean
    public DataSource bbdd2043DataSource() {
        return createDataSource("bbdd2043");
    }

    @Bean
    public DataSource bbdd2044DataSource() {
        return createDataSource("bbdd2044");
    }

    @Bean
    public DataSource bbdd2045DataSource() {
        return createDataSource("bbdd2045");
    }

    @Bean
    public DataSource bbdd2046DataSource() {
        return createDataSource("bbdd2046");
    }

    @Bean
    public DataSource bbdd2047DataSource() {
        return createDataSource("bbdd2047");
    }

    @Bean
    public DataSource bbdd2048DataSource() {
        return createDataSource("bbdd2048");
    }

    @Bean
    public DataSource bbdd2049DataSource() {
        return createDataSource("bbdd2049");
    }

    @Bean
    public DataSource bbdd2050DataSource() {
        return createDataSource("bbdd2050");
    }

    @Bean
    public DataSource bbdd2051DataSource() {
        return createDataSource("bbdd2051");
    }

    @Bean
    public DataSource bbdd2052DataSource() {
        return createDataSource("bbdd2052");
    }

    @Bean
    public DataSource bbdd2053DataSource() {
        return createDataSource("bbdd2053");
    }

    @Bean
    public DataSource bbdd2054DataSource() {
        return createDataSource("bbdd2054");
    }

    @Bean
    public DataSource bbdd2055DataSource() {
        return createDataSource("bbdd2055");
    }

    private DataSource createDataSource(String prefix) {
        DriverManagerDataSource dataSource = new DriverManagerDataSource();
        dataSource.setUrl(env.getProperty(prefix + ".datasource.url"));
        dataSource.setUsername(env.getProperty(prefix + ".datasource.username"));
        dataSource.setPassword(env.getProperty(prefix + ".datasource.password"));
        dataSource.setDriverClassName(env.getProperty(prefix + ".datasource.driver-class-name"));
        return dataSource;
    }

    @Bean
    public LocalContainerEntityManagerFactoryBean entityManagerFactory() {
        LocalContainerEntityManagerFactoryBean em = new LocalContainerEntityManagerFactoryBean();
        em.setDataSource(dataSource());
        em.setPackagesToScan("es.upm.fi.equalinf.saic.model");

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
