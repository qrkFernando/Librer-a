package com.libreria.LibreriaOnline.Service.interfaces;

import com.libreria.LibreriaOnline.Model.Pedido;
import java.util.List;
import java.util.Optional;

public interface PedidoService extends CrudService<Pedido, Long> {
    Optional<Pedido> buscarPorNumeroPedido(String numeroPedido);
    List<Pedido> listarPorUsuario(Long usuarioId);
    Pedido crearDesdeCarrito(Long usuarioId, String proveedorPago,  String metodoEnvio);
    Optional<Pedido> obtenerPorIdParaBoleta(Long id);
}
