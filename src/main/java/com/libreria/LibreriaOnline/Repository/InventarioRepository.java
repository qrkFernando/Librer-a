package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.libreria.LibreriaOnline.Model.Inventario;
import com.libreria.LibreriaOnline.Model.InventarioId;

import java.util.List;

public interface InventarioRepository extends JpaRepository<Inventario, InventarioId> {
    List<Inventario> findByProductoId(Long productoId);
}
