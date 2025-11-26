package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.*;
import com.libreria.LibreriaOnline.Repository.*;
import com.libreria.LibreriaOnline.Service.interfaces.PagoService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;

@Service
@Transactional
public class PagoServiceImpl implements PagoService {

    private final PagoRepository pagoRepository;
    private final PedidoRepository pedidoRepository;
    private final ProductoRepository productoRepository;

    public PagoServiceImpl(PagoRepository pagoRepository, PedidoRepository pedidoRepository,
                           ProductoRepository productoRepository) {
        this.pagoRepository = pagoRepository;
        this.pedidoRepository = pedidoRepository;
        this.productoRepository = productoRepository;
    }

    @Override
    public Pago registrarPago(Long pedidoId, String proveedor, BigDecimal monto, String moneda, String transaccionId) {
        Pedido pedido = pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));

        Pago pago = new Pago();
        pago.setPedido(pedido);
        pago.setProveedor(proveedor);
        pago.setMonto(monto);
        pago.setMoneda(moneda);
        pago.setTransaccionId(transaccionId);
        pago.setEstado("APROBADO");
        pago.setCreadoEn(Instant.now());

        pagoRepository.save(pago);

        // ✅ Descontar stock de cada producto del pedido
        if (pedido.getItems() != null) {
            pedido.getItems().forEach(item -> {
                Producto producto = item.getProducto();
                if (producto != null) {
                    int nuevoStock = producto.getStock() - item.getCantidad();
                    if (nuevoStock < 0) {
                        throw new RuntimeException("Stock insuficiente para: " + producto.getTitulo());
                    }
                    producto.setStock(nuevoStock);
                    productoRepository.save(producto);
                }
            });
        }

        // 🧾 Actualizar estado del pedido
        pedido.setEstado("PAGADO");
        pedidoRepository.save(pedido);

        return pago;
    }
}