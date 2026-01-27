package es.upm.fi.equalinf.saic.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer webMvcConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**").allowedMethods("GET", "POST", "PUT", "DELETE").allowedOrigins("https://localhost",
                        "https://localhost:3000",
                        "https://epac-dev.fi.upm.es",
                        "https://epac-qa.fi.upm.es",
                        "https://epac-prod.fi.upm.es",
                        "https://equalinf-dev.fi.upm.es",
                        "https://equalinf-qa.fi.upm.es",
                        "https://equalinf-prod.fi.upm.es").allowCredentials(true);
            }
        };
    }
}
