package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.libreria.LibreriaOnline.Model.Categoria;
import com.libreria.LibreriaOnline.dto.CategoriaDTO;

import java.util.List;
import java.util.Optional;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    Optional<Categoria> findBySlug(String slug);
    @Query("SELECT new com.libreria.LibreriaOnline.dto.CategoriaDTO(c.id, c.nombre, c.slug, c.imagen) FROM Categoria c")
List<CategoriaDTO> listarDTO();
}
