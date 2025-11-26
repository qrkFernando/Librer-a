package com.libreria.LibreriaOnline.Service.interfaces;

import com.libreria.LibreriaOnline.Model.Usuario;
import java.util.Optional;
import java.util.List;

public interface UsuarioService extends CrudService<Usuario, Long> {
    Optional<Usuario> buscarPorCorreo(String correo);
    Optional<Usuario> buscarPorTelefono(String telefono);
    Optional<Usuario> buscarPorNombreUsuario(String nombreUsuario);
    List<Usuario> buscarPorNombreOEmail(String query);
}
