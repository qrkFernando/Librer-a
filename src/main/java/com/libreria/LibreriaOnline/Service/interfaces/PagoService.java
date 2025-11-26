package com.libreria.LibreriaOnline.Service.interfaces;

import com.libreria.LibreriaOnline.Model.Pago;

import java.math.BigDecimal;

public interface PagoService {
    Pago registrarPago(Long pedidoId, String proveedor, BigDecimal monto, String moneda, String transaccionId);
}