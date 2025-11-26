package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.Pago;
import com.libreria.LibreriaOnline.Service.interfaces.PagoService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/pagos")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class PagoController {

    private final PagoService pagoService;

    public PagoController(PagoService pagoService) {
        this.pagoService = pagoService;
    }

    @PostMapping("/registrar")
    public Pago registrarPago(@RequestBody Map<String, Object> payload) {
        Long pedidoId = Long.valueOf(payload.get("pedidoId").toString());
        String proveedor = payload.get("proveedor").toString();
        BigDecimal monto = new BigDecimal(payload.get("monto").toString());
        String moneda = payload.get("moneda").toString();
        String transaccionId = payload.getOrDefault("transaccionId", "TX-" + System.currentTimeMillis()).toString();

        return pagoService.registrarPago(pedidoId, proveedor, monto, moneda, transaccionId);
    }
}