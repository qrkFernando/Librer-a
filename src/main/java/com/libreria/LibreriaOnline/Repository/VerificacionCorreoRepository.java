package com.libreria.LibreriaOnline.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.libreria.LibreriaOnline.Model.Usuario;
import com.libreria.LibreriaOnline.Model.VerificacionCorreo;

public interface VerificacionCorreoRepository extends JpaRepository<VerificacionCorreo, Long> { 
    Optional<VerificacionCorreo> findByCodigo(String codigo);
    List<VerificacionCorreo> findByUsuario(Usuario usuario);
}
