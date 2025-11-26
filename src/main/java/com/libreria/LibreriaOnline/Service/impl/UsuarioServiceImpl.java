package com.libreria.LibreriaOnline.Service.impl;


import com.libreria.LibreriaOnline.Model.Usuario;
import com.libreria.LibreriaOnline.Repository.UsuarioRepository;
import com.libreria.LibreriaOnline.Service.interfaces.UsuarioService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioServiceImpl(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public List<Usuario> listar() {
        return usuarioRepository.findAll();
    }

    @Override
    public Optional<Usuario> obtenerPorId(Long id) {
        return usuarioRepository.findById(id);
    }

    @Override
    public Usuario guardar(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    @Override
    public Usuario actualizar(Long id, Usuario usuario) {
        return usuarioRepository.findById(id)
                .map(u -> {
                    u.setCorreo(usuario.getCorreo());
                    u.setTelefono(usuario.getTelefono());
                    u.setNombreUsuario(usuario.getNombreUsuario());
                    u.setClaveHash(usuario.getClaveHash());
                    u.setHabilitado(usuario.isHabilitado());
                    return usuarioRepository.save(u);
                })
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }

    @Override
    public void eliminar(Long id) {
        usuarioRepository.deleteById(id);
    }

    @Override
    public Optional<Usuario> buscarPorCorreo(String correo) {
        return usuarioRepository.findByCorreo(correo);
    }

    @Override
    public Optional<Usuario> buscarPorTelefono(String telefono) {
        return usuarioRepository.findByTelefono(telefono);
    }

    @Override
    public Optional<Usuario> buscarPorNombreUsuario(String nombreUsuario) {
        return usuarioRepository.findByNombreUsuario(nombreUsuario);
    }

    @Override
    public List<Usuario> buscarPorNombreOEmail(String query) {
        return usuarioRepository.findByNombreUsuarioContainingIgnoreCaseOrCorreoContainingIgnoreCase(query, query);
    }
}