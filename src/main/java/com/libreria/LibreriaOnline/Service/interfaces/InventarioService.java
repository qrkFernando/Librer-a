package com.libreria.LibreriaOnline.Service.interfaces;

import com.libreria.LibreriaOnline.Model.Inventario;
import com.libreria.LibreriaOnline.Model.InventarioId;

import java.util.List;

public interface InventarioService extends CrudService<Inventario, InventarioId> {
    List<Inventario> listarPorProducto(Long productoId);
    void ajustarStock(Long productoId, Long almacenId, int cantidad);
}
