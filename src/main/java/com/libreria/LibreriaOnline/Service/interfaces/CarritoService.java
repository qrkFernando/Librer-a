package com.libreria.LibreriaOnline.Service.interfaces;

import com.libreria.LibreriaOnline.Model.Carrito;
import com.libreria.LibreriaOnline.Model.ItemCarrito;

import java.util.List;
import java.util.Optional;

public interface CarritoService extends CrudService<Carrito, Long> {
    Optional<Carrito> obtenerCarritoAbiertoPorUsuario(Long usuarioId);
    List<ItemCarrito> obtenerItems(Long carritoId);
    ItemCarrito agregarProducto(Long carritoId, Long productoId, int cantidad);
    void eliminarProducto(Long carritoId, Long productoId);
    void vaciarCarrito(Long carritoId);
}
