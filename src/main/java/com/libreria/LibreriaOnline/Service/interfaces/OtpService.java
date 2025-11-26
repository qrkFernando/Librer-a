package com.libreria.LibreriaOnline.Service.interfaces;

import java.util.Optional;

import com.libreria.LibreriaOnline.Model.Usuario;
import com.libreria.LibreriaOnline.Model.VerificacionCorreo;

public interface OtpService {
    String generarYEnviarOTP(Usuario usuario);
    boolean verificarOTP(String codigo);
    Optional<VerificacionCorreo> getByCodigo(String codigo); // 👈 nuevo
    void save(VerificacionCorreo verificacion); 
    
}
