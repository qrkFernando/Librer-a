package com.libreria.LibreriaOnline.dto.auth;

import jakarta.validation.constraints.*;
import lombok.Data;
@Data
public class RegisterRequest {
    @NotBlank
    @Size(min = 3, max = 50)
    private String nombreUsuario;

    @Email
    private String correo;

    @Size(min = 9, max = 30)
    private String telefono;

    @NotBlank
    @Size(min = 6, message = "La contraseña debe tener al menos 6 caracteres")
    private String password;
}

