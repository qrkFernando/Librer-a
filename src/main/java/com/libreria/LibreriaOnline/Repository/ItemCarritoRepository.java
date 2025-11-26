package com.libreria.LibreriaOnline.Repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.libreria.LibreriaOnline.Model.ItemCarrito;
import com.libreria.LibreriaOnline.Model.ItemCarritoId;

import java.util.List;

public interface ItemCarritoRepository extends JpaRepository<ItemCarrito, ItemCarritoId> {
    List<ItemCarrito> findByCarritoId(Long carritoId);
    void deleteByCarritoId(Long carritoId);
    boolean existsById(ItemCarritoId id);
}
