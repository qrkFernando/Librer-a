package com.libreria.LibreriaOnline.dto.auth;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data                   // ✅ genera getters y setters
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
  private String accessToken;
  private String refreshToken;
  private String tokenType = "Bearer";
  public AuthResponse(String a, String r){ this.accessToken=a; this.refreshToken=r; }
  // getters
}
