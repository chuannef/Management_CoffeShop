package com.cafemng;

import com.cafemng.model.User;
import com.cafemng.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
@EnableScheduling
@RequiredArgsConstructor
public class CafeManagementApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(CafeManagementApplication.class, args);
    }
    
    @Bean
    CommandLineRunner init(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            // Create default root user if not exists
            if (!userRepository.existsByUsername("root")) {
                User root = new User();
                root.setUsername("root");
                root.setPassword(passwordEncoder.encode("root123"));
                root.setFullName("Administrator");
                root.setEmail("admin@cafe.com");
                root.setRole(User.UserRole.ADMIN);
                userRepository.save(root);
               
            }
        };
    }
}
