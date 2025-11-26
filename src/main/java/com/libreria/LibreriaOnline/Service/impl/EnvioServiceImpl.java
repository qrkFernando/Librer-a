package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.Envio;
import com.libreria.LibreriaOnline.Model.Pedido;
import com.libreria.LibreriaOnline.Model.Transportista;
import com.libreria.LibreriaOnline.Repository.EnvioRepository;
import com.libreria.LibreriaOnline.Repository.PedidoRepository;
import com.libreria.LibreriaOnline.Repository.TransportistaRepository;
import com.libreria.LibreriaOnline.Service.interfaces.EnvioService;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.Optional;

@Service
public class EnvioServiceImpl implements EnvioService {

    private final EnvioRepository envioRepo;
    private final PedidoRepository pedidoRepo;
    private final TransportistaRepository transportistaRepo;

    public EnvioServiceImpl(
            EnvioRepository envioRepo,
            PedidoRepository pedidoRepo,
            TransportistaRepository transportistaRepo
    ) {
        this.envioRepo = envioRepo;
        this.pedidoRepo = pedidoRepo;
        this.transportistaRepo = transportistaRepo;
    }

    @Override
    public Envio crearEnvioParaPedido(Long pedidoId, Long transportistaId) {

        Pedido pedido = pedidoRepo.findById(pedidoId)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));

        Transportista t = transportistaRepo.findById(transportistaId)
                .orElseThrow(() -> new RuntimeException("Transportista no encontrado"));

        Envio envio = new Envio();
        envio.setPedido(pedido);
        envio.setTransportista(t);
        envio.setEstado("PENDIENTE");
        envio.setEnviadoEn(Instant.now());
        envio.setNumeroSeguimiento(UUID.randomUUID().toString());

        return envioRepo.save(envio);
    }

    @Override
    public Envio obtenerPorPedido(Long pedidoId) {
        return envioRepo.findAll()
                .stream()
                .filter(e -> e.getPedido().getId().equals(pedidoId))
                .findFirst()
                .orElse(null);
    }

    @Override
    public List<Envio> listar() {
        return envioRepo.findAll();
    }

    @Override
    public Envio actualizarEstado(Long envioId, String nuevoEstado) {
        Envio envio = envioRepo.findById(envioId)
                .orElseThrow(() -> new RuntimeException("Envio no encontrado"));

        envio.setEstado(nuevoEstado);

        if (nuevoEstado.equalsIgnoreCase("ENTREGADO")) {
            envio.setEntregadoEn(Instant.now());
        }

        return envioRepo.save(envio);
    }

    @Override
public Envio crearEnvioParaPedido(Pedido pedido) {

    // Transportista por defecto (puedes cambiarlo)
    Transportista t = transportistaRepo.findById(1L)
            .orElseThrow(() -> new RuntimeException("Transportista por defecto no encontrado"));

    Envio envio = new Envio();
    envio.setPedido(pedido);
    envio.setTransportista(t);
    envio.setEstado("PENDIENTE");
    envio.setEnviadoEn(Instant.now());
    envio.setNumeroSeguimiento(UUID.randomUUID().toString());

    return envioRepo.save(envio);
}

    @Override
    public void asignarTransportista(Long pedidoId, Transportista transportista) {
        Envio envio = obtenerPorPedido(pedidoId);
        if (envio == null) {
            // Si no existe envío, crear uno nuevo
            Pedido pedido = pedidoRepo.findById(pedidoId)
                    .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));
            
            envio = new Envio();
            envio.setPedido(pedido);
            envio.setEstado("PENDIENTE");
            envio.setEnviadoEn(Instant.now());
            envio.setNumeroSeguimiento(UUID.randomUUID().toString());
        }
        
        envio.setTransportista(transportista);
        envioRepo.save(envio);
    }

    @Override
    public Optional<Envio> obtenerPorId(Long id) {
        return envioRepo.findById(id);
    }

    @Override
    public Envio guardar(Envio envio) {
        return envioRepo.save(envio);
    }

}
