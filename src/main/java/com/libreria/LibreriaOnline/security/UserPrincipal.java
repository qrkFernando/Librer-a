package com.libreria.LibreriaOnline.security;

import com.libreria.LibreriaOnline.Model.Rol;
import com.libreria.LibreriaOnline.Model.Usuario;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.stream.Collectors;

public class UserPrincipal implements UserDetails {
  private static final long serialVersionUID = 1L;
  
  private final transient Usuario usuario;
  

  public UserPrincipal(Usuario u){ this.usuario = u; }

  @Override
  public Collection<? extends GrantedAuthority> getAuthorities() {
    if (usuario.getRoles()==null) return java.util.List.of();
    return usuario.getRoles().stream()
        .map(Rol::getNombre)
        .map(r -> new SimpleGrantedAuthority("ROLE_" + r.toUpperCase()))
        .collect(Collectors.toList());
  }

  @Override public String getPassword() { return usuario.getClaveHash(); }
  @Override public String getUsername() {
    // username para login interno; podrías usar email si prefieres
    return usuario.getNombreUsuario() != null ? usuario.getNombreUsuario() :
           usuario.getCorreo() != null ? usuario.getCorreo() : usuario.getTelefono();
  }
  @Override public boolean isAccountNonExpired() { return true; }
  @Override public boolean isAccountNonLocked() { return true; }
  @Override public boolean isCredentialsNonExpired() { return true; }
  @Override public boolean isEnabled() { return usuario.isHabilitado(); }

  public Long getId(){ return usuario.getId(); }
  public Usuario getUsuario(){ return usuario; }
}
