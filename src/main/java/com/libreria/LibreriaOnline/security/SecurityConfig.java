package com.libreria.LibreriaOnline.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;

import java.util.List;
import java.util.Map;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;
    private final UserDetailsServiceImpl userDetailsService;

    public SecurityConfig(JwtAuthenticationFilter jwtFilter, UserDetailsServiceImpl userDetailsService) {
        this.jwtFilter = jwtFilter;
        this.userDetailsService = userDetailsService;
    }

    // ================================================================
    // 🔥 CUSTOM ENTRYPOINT → Devuelve 400 en vez de 403 cuando falla JWT
    // ================================================================
    @Bean
    public AuthenticationEntryPoint customEntryPoint() {
        return (request, response, authException) -> {
            response.setStatus(400);  // <-- lo que pide tu frontend
            response.setContentType("application/json");

            Map<String, Object> json = Map.of(
                    "mensaje", null,
                    "error", "Solicitud inválida",
                    "timestamp", java.time.Instant.now().toString()
            );

            new ObjectMapper().writeValue(response.getOutputStream(), json);
        };
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http.cors(cors -> cors.configurationSource(request -> {
            CorsConfiguration config = new CorsConfiguration();
            config.setAllowedOrigins(List.of(
                    "http://localhost:5173",
                    "http://localhost:3000",
                    "https://tu-dominio.com"
            ));
            config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
            config.setAllowedHeaders(List.of("*"));
            config.setAllowCredentials(true);
            return config;
        }));

        http.csrf(csrf -> csrf.disable())
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                // 🟦 Manejo de errores JWT → devuelve 400
                .exceptionHandling(ex -> ex.authenticationEntryPoint(customEntryPoint()))

                .authorizeHttpRequests(auth -> auth

                        // PÚBLICOS
                        .requestMatchers(
                                "/api/auth/**",
                                "/api/public/**",
                                "/uploads/**",
                                "/api/productos/**",
                                "/api/categorias/**",
                                "/api/carritos/**",
                                "/api/admin/productos/**",
                                "/api/admin/categorias/**",
                                "/actuator/health"
                        ).permitAll()

                        // Crear pedido SIN TOKEN
                        .requestMatchers("/api/pedidos/crear-desde-carrito/**").permitAll()
                        
                        // Boletas y test endpoints - acceso público
                        .requestMatchers("/api/pedidos/*/boleta", "/api/boletas/*", "/api/pedidos/*/test", "/api/test/**").permitAll()
                        
                        // Endpoint temporal para debug sin autenticación
                        .requestMatchers("/api/pedidos/debug/**").permitAll()
                        


                        // PROTEGIDOS
                        .requestMatchers("/api/pedidos/usuario/**").authenticated()
                        .requestMatchers("/api/pedidos/**").authenticated()

                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .requestMatchers("/api/user/**").hasRole("CUSTOMER")
                        .requestMatchers("/api/transportistas/**").hasRole("ADMIN")

                        // Cualquier otra ruta requiere token
                        .anyRequest().authenticated()
                )
                .authenticationProvider(authenticationProvider())
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(passwordEncoder());
        provider.setUserDetailsService(userDetailsService);
        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
