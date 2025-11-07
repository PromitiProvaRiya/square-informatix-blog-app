package com.company.blog.blog_backend.config;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                // disable CSRF for APIs (OK for dev)
                .csrf(csrf -> csrf.disable())
                // allow every request (we'll add auth later)
                .authorizeHttpRequests(auth -> auth.anyRequest().permitAll())
                // turn off default login prompts
                .httpBasic(basic -> basic.disable())
                .formLogin(form -> form.disable());

        return http.build();
    }
}