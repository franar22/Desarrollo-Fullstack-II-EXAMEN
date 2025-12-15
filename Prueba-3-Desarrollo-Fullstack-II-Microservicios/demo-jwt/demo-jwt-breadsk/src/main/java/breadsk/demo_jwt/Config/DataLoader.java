package breadsk.demo_jwt.Config;



import breadsk.demo_jwt.User.Role;
import breadsk.demo_jwt.User.User;
import breadsk.demo_jwt.User.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            log.info("Cargando datos iniciales de usuarios en Auth Service...");
            
            List<User> users = Arrays.asList(
                User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("admin123"))
                    .firstname("Administrador")
                    .lastname("Sistema")
                    .role(Role.ADMIN)
                    .build(),
                    
                User.builder()
                    .username("vendedor1")
                    .password(passwordEncoder.encode("vendedor123"))
                    .firstname("Carlos")
                    .lastname("Vendedor")
                    .role(Role.VENDEDOR)
                    .build(),
                    
                User.builder()
                    .username("usuario1")
                    .password(passwordEncoder.encode("usuario123"))
                    .firstname("Ana")
                    .lastname("Usuario")
                    .role(Role.USER)
                    .build(),
                    
                User.builder()
                    .username("juanperez")
                    .password(passwordEncoder.encode("password123"))
                    .firstname("Juan")
                    .lastname("Pérez")
                    .role(Role.USER)
                    .build()
            );

            userRepository.saveAll(users);
            log.info("✅ {} usuarios cargados exitosamente en Auth Service", users.size());
            
            // Verificar que se guardaron
            List<User> allUsers = userRepository.findAll();
            log.info("Total de usuarios en BD: {}", allUsers.size());
            allUsers.forEach(user -> 
                log.info("Usuario: {} - {} {} ({})", 
                    user.getUsername(), user.getFirstname(), user.getLastname(), user.getRole())
            );
        } else {
            List<User> existingUsers = userRepository.findAll();
            log.info("✅ Ya existen {} usuarios en el Auth Service:", existingUsers.size());
            existingUsers.forEach(user -> 
                log.info(" - {} ({} {}) - {}", 
                    user.getUsername(), user.getFirstname(), user.getLastname(), user.getRole())
            );
        }
    }
}