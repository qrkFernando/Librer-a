package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.Categoria;
import com.libreria.LibreriaOnline.Repository.CategoriaRepository;
import com.libreria.LibreriaOnline.Service.interfaces.CategoriaService;
import com.libreria.LibreriaOnline.dto.CategoriaDTO;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CategoriaServiceImpl implements CategoriaService {

    private final CategoriaRepository categoriaRepository;

    public CategoriaServiceImpl(CategoriaRepository categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }

    @Override
public List<CategoriaDTO> listar() {
    System.out.println("🟢 [BACKEND] Entrando en listar categorías (DTO limpio)");
    return categoriaRepository.listarDTO();
}

    @Override
    public Optional<Categoria> obtenerPorId(Long id) {
        return categoriaRepository.findById(id);
    }

    @Override
    public Optional<Categoria> obtenerPorSlug(String slug) {
        return categoriaRepository.findBySlug(slug);
    }

    @Override
    public Categoria guardar(Categoria categoria) {
        return categoriaRepository.save(categoria);
    }

    @Override
    public Categoria actualizar(Long id, Categoria categoria) {
        return categoriaRepository.findById(id)
                .map(c -> {
                    c.setNombre(categoria.getNombre());
                    c.setSlug(categoria.getSlug());
                    c.setImagen(categoria.getImagen());
                    return categoriaRepository.save(c);
                })
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
    }

    @Override
    public void eliminar(Long id) {
        categoriaRepository.deleteById(id);
    }
}
