package com.example.Acciones.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import com.example.Acciones.dto.UserInfoDTO;

import lombok.RequiredArgsConstructor;
import reactor.core.publisher.Mono;

@Component
@RequiredArgsConstructor
public class AuthServiceClient {
    private final WebClient.Builder webClientBuilder;

    @Value("${auth.service.url:http://localhost:8081}")
    private String authServiceUrl;

    public Mono<UserInfoDTO> getUserInfo(String token) {
        return webClientBuilder.build()
                .get()
                .uri(authServiceUrl + "/api/v1/auth/user-info")
                .header("Authorization", "Bearer " + token)
                .retrieve()
                .bodyToMono(UserInfoDTO.class);
    }

    public Mono<Boolean> validateToken(String token) {
        return webClientBuilder.build()
                .post()
                .uri(authServiceUrl + "/api/v1/auth/validate-token")
                .header("Authorization", "Bearer " + token)
                .retrieve()
                .bodyToMono(Boolean.class);
    }


    

}
