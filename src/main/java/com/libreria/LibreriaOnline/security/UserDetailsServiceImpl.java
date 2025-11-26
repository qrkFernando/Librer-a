package com.libreria.LibreriaOnline.security;

import com.libreria.LibreriaOnline.Model.Usuario;
import com.libreria.LibreriaOnline.Repository.UsuarioRepository;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

  private final UsuarioRepository usuarioRepo;

  public UserDetailsServiceImpl(UsuarioRepository usuarioRepo) {
    this.usuarioRepo = usuarioRepo;
  }

  @Override
  public UserDetails loadUserByUsername(String identificador) throws UsernameNotFoundException {
    Usuario u = usuarioRepo.findByCorreo(identificador)
        .or(() -> usuarioRepo.findByTelefono(identificador))
        .or(() -> usuarioRepo.findByNombreUsuario(identificador))
        .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado"));
    return new UserPrincipal(u);
  }
}

