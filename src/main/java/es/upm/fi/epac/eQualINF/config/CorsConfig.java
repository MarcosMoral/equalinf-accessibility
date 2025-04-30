package es.upm.fi.epac.eQualINF.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer wegMvcConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**").allowedMethods("GET", "POST", "PUT", "DELETE").allowedOrigins("http://localhost",
                "http://localhost:3000",
                "http://epac-dev.fi.upm.es",
                "http://epac-qa.fi.upm.es",
                "http://epac-prod.fi.upm.es",
                "http://equalinf-dev.fi.upm.es");
            }
        };
    }
}