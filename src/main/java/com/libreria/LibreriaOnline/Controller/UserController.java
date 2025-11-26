package com.libreria.LibreriaOnline.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @PreAuthorize("hasRole('CUSTOMER')") // Solo clientes autenticados
    @GetMapping("/profile")
    public ResponseEntity<?> perfil() {
        return ResponseEntity.ok(Map.of(
            "mensaje", "Bienvenido Cliente 📚",
            "info", Map.of(
                "nombre", "Usuario de ejemplo",
                "membresia", "Básica"
            )
        ));
    }
}
