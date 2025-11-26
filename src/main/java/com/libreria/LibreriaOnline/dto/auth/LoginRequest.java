package com.libreria.LibreriaOnline.dto.auth;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {
  @NotBlank private String identificador; // email o telefono o nombreUsuario
  @NotBlank private String password;
  // getters/setters
}
