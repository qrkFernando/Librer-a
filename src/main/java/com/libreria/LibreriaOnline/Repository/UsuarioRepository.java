package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.libreria.LibreriaOnline.Model.Usuario;

import java.util.Optional;
import java.util.List;

public interface UsuarioRepository extends JpaRepository<com.libreria.LibreriaOnline.Model.Usuario, Long> {
    Optional<Usuario> findByCorreo(String correo);
    Optional<Usuario> findByTelefono(String telefono);
    Optional<Usuario> findByNombreUsuario(String nombreUsuario);

    boolean existsByCorreo(String correo);
    boolean existsByTelefono(String telefono);
    boolean existsByNombreUsuario(String nombreUsuario);
    
    List<Usuario> findByNombreUsuarioContainingIgnoreCaseOrCorreoContainingIgnoreCase(String nombreUsuario, String correo);
}
