
package com.sathish.ecommerce.multivendor.config;

import java.util.Arrays;
import java.util.Collections;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.www.BasicAuthenticationFilter;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class AppConfig {

        @Bean
        SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

                http
                                .sessionManagement(management -> management
                                                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                                .authorizeHttpRequests(authorize -> authorize
                                                .requestMatchers("/api/products/*/reviews").permitAll()
                                                .requestMatchers("/api/**").authenticated()
                                                .anyRequest().permitAll())
                                .addFilterBefore(
                                                new JwtTokenValidator(),
                                                BasicAuthenticationFilter.class)
                                .csrf(csrf -> csrf.disable())
                                .cors(cors -> cors.configurationSource(corsConfigurationSource()));

                return http.build();
        }

        private CorsConfigurationSource corsConfigurationSource() {

                return request -> {

                        CorsConfiguration cfg = new CorsConfiguration();

                        cfg.setAllowedOrigins(
                                        Collections.singletonList("http://localhost:3000"));

                        cfg.setAllowedMethods(
                                        Arrays.asList(
                                                        "GET",
                                                        "POST",
                                                        "PUT",
                                                        "DELETE",
                                                        "PATCH",
                                                        "OPTIONS"));

                        cfg.setAllowedHeaders(
                                        Collections.singletonList("*"));

                        cfg.setAllowCredentials(true);

                        cfg.setExposedHeaders(
                                        Collections.singletonList("Authorization"));

                        cfg.setMaxAge(
                                        java.time.Duration.ofSeconds(36001));

                        return cfg;
                };
        }

        @Bean
        PasswordEncoder passwordEncoder() {
                return new BCryptPasswordEncoder();
        }

        @Bean
        public RestTemplate restTemplate() {
                return new RestTemplate();
        }
}
