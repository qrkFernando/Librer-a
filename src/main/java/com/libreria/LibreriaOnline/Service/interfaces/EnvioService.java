package com.libreria.LibreriaOnline.Service.interfaces;

import com.libreria.LibreriaOnline.Model.Envio;
import com.libreria.LibreriaOnline.Model.Pedido;
import com.libreria.LibreriaOnline.Model.Transportista;

import java.util.List;
import java.util.Optional;

public interface EnvioService {
    Envio crearEnvioParaPedido(Long pedidoId, Long transportistaId);
    Envio obtenerPorPedido(Long pedidoId);
    List<Envio> listar();
    Envio actualizarEstado(Long envioId, String nuevoEstado);
    Envio crearEnvioParaPedido(Pedido pedido);
    void asignarTransportista(Long pedidoId, Transportista transportista);
    Optional<Envio> obtenerPorId(Long id);
    Envio guardar(Envio envio);
}
