package com.example.Admin.client;

import com.example.Admin.dto.UserDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;

import java.util.List;

@Component
@RequiredArgsConstructor
public class AuthServiceClient {

    private final WebClient.Builder webClientBuilder;

    @Value("${auth.service.url:http://localhost:8081}")
    private String authServiceUrl;

    public Flux<UserDTO> getAllUsersFromAuth() {
        return webClientBuilder.build()
                .get()
                .uri(authServiceUrl + "/api/v1/admin/users") 
                .header("Authorization", "Bearer {token}") 
                .retrieve()
                .bodyToFlux(UserDTO.class);
    }
}