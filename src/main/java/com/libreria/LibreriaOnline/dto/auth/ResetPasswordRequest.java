package com.libreria.LibreriaOnline.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ResetPasswordRequest {

    @Email(message = "Correo inválido")
    private String correo;

    @NotBlank(message = "El código es obligatorio")
    private String codigo;

    @NotBlank(message = "La nueva contraseña no puede estar vacía")
    private String nuevaPassword;
}
