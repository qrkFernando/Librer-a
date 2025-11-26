package com.libreria.LibreriaOnline.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

@Data
public class PedidoDTO {

    private Long id;
    private String numeroPedido;
    private String estado;
    private BigDecimal montoTotal;
    private String moneda;
    private String metodoEnvio;
    private Instant creadoEn;

    private Long usuarioId;

    private List<ItemDTO> items;
    private List<PagoDTO> pagos;

    @Data
    public static class ItemDTO {
        private Long productoId;
        private String titulo;
        private int cantidad;
        private BigDecimal precioUnitario;
        private BigDecimal subtotal;
        private String moneda;
    }

    @Data
    public static class PagoDTO {
        private Long id;
        private String proveedor;
        private String estado;
        private BigDecimal monto;
        private String moneda;
        private String transaccionId;
        private Instant fechaPago;
    }
}
