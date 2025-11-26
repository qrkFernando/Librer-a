package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data 
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "items_pedido")
public class ItemPedido {
    @EmbeddedId
    private ItemPedidoId id;

    private int cantidad;
    private BigDecimal precioUnitario;
    private String moneda;
    private BigDecimal subtotal;

    @ManyToOne
    @MapsId("pedidoId")
    @JoinColumn(name = "pedido_id")
    @JsonIgnoreProperties({"usuario", "items", "pagos"})
    private Pedido pedido;

    @ManyToOne
    @MapsId("productoId")
    @JoinColumn(name = "producto_id")
    @JsonIgnoreProperties({"items"})
    private Producto producto;
}
