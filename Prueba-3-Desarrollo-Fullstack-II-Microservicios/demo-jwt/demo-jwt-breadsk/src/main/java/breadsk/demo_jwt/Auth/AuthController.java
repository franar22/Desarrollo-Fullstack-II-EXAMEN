package breadsk.demo_jwt.Auth;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/v1/auth")  
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@Tag(
    name = "Autenticación", 
    description = "API de autenticación y gestión de tokens JWT para acceso al sistema"
)
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    @Operation(
        summary = "Iniciar sesión en el sistema",
        description = "Autentica un usuario con sus credenciales (username y password) y retorna un token JWT válido junto con la información del usuario"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Inicio de sesión exitoso - Token JWT generado",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(
                    implementation = AuthResponse.class,
                    example = "{\"token\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...\", \"username\": \"usuario1\", \"firstname\": \"Juan\", \"lastname\": \"Pérez\", \"role\": \"USER\"}"
                )
            )
        ),
        @ApiResponse(
            responseCode = "401",
            description = "Credenciales inválidas - Usuario o contraseña incorrectos"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Datos inválidos - Campos requeridos faltantes"
        )
    })
    public ResponseEntity<AuthResponse> login(
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Credenciales de acceso del usuario",
            required = true,
            content = @Content(
                schema = @Schema(
                    implementation = LoginRequest.class,
                    example = "{\"username\": \"usuario1\", \"password\": \"password123\"}"
                )
            )
        )
        @RequestBody LoginRequest request
    ) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/register")
    @Operation(
        summary = "Registrar nuevo usuario en el sistema",
        description = "Crea una nueva cuenta de usuario con los datos proporcionados. El usuario se registra con rol USER por defecto. Valida que el username sea único"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Usuario registrado exitosamente - Token JWT generado automáticamente",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(
                    implementation = AuthResponse.class,
                    example = "{\"token\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...\", \"username\": \"nuevousuario\", \"firstname\": \"María\", \"lastname\": \"González\", \"role\": \"USER\"}"
                )
            )
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Datos inválidos - Campos requeridos faltantes o username ya existe"
        ),
        @ApiResponse(
            responseCode = "409",
            description = "Conflicto - El username ya está registrado en el sistema"
        )
    })
    public ResponseEntity<AuthResponse> register(
        @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "Datos del nuevo usuario a registrar. Todos los campos son requeridos",
            required = true,
            content = @Content(
                schema = @Schema(
                    implementation = RegisterRequest.class,
                    example = "{\"username\": \"nuevousuario\", \"password\": \"password123\", \"firstname\": \"María\", \"lastname\": \"González\"}"
                )
            )
        )
        @RequestBody RegisterRequest request
    ) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/validate-token")
    @Operation(
        summary = "Validar token JWT",
        description = "Verifica si un token JWT es válido, no ha expirado y corresponde a un usuario activo. Útil para verificar sesiones antes de realizar operaciones sensibles"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Token validado - Retorna true si es válido, false si no lo es",
            content = @Content(
                schema = @Schema(
                    type = "boolean",
                    example = "true"
                )
            )
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Formato de token inválido"
        )
    })
    public ResponseEntity<Boolean> validateToken(
        @Parameter(
            description = "Token JWT en formato Bearer. Debe incluir el prefijo 'Bearer ' seguido del token",
            required = true,
            example = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
        )
        @RequestHeader("Authorization") String token
    ) {
        try {
            String jwt = token.substring(7); 
            boolean isValid = authService.validateToken(jwt);
            return ResponseEntity.ok(isValid);
        } catch (Exception e) {
            return ResponseEntity.ok(false);
        }
    }

    @GetMapping("/user-info")
    @Operation(
        summary = "Obtener información del usuario autenticado",
        description = "Extrae y retorna la información del usuario desde un token JWT válido. No requiere consulta a base de datos, la información se obtiene directamente del token"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Información del usuario obtenida exitosamente desde el token",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(
                    implementation = AuthResponse.class,
                    example = "{\"username\": \"usuario1\", \"firstname\": \"Juan\", \"lastname\": \"Pérez\", \"role\": \"USER\"}"
                )
            )
        ),
        @ApiResponse(
            responseCode = "401",
            description = "Token inválido o expirado"
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Formato de token inválido o header Authorization no presente"
        )
    })
    public ResponseEntity<AuthResponse> getUserInfo(
        @Parameter(
            description = "Token JWT en formato Bearer",
            required = true,
            example = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
        )
        @RequestHeader("Authorization") String token
    ) {
        String jwt = token.substring(7); 
        return ResponseEntity.ok(authService.getUserInfoFromToken(jwt));
    }
}