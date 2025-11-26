package com.libreria.LibreriaOnline.Service.interfaces;

import com.libreria.LibreriaOnline.Model.Categoria;
import com.libreria.LibreriaOnline.dto.CategoriaDTO;

import java.util.List;
import java.util.Optional;

public interface CategoriaService {
    List<CategoriaDTO> listar();
    Optional<Categoria> obtenerPorId(Long id);
    Optional<Categoria> obtenerPorSlug(String slug);
    Categoria guardar(Categoria categoria);
    Categoria actualizar(Long id, Categoria categoria);
    void eliminar(Long id);
}
