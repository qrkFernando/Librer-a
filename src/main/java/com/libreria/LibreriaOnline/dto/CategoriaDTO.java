package com.libreria.LibreriaOnline.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CategoriaDTO {
    private Long id;
    private String nombre;
    private String slug;
    private String imagen;
    private List<String> productos; // opcional

    public CategoriaDTO(Long id, String nombre, String slug, String imagen) {
        this.id = id;
        this.nombre = nombre;
        this.slug = slug;
        this.imagen = imagen;
    }
}