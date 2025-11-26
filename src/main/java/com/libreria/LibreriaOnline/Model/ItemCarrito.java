package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "items_carrito")
public class ItemCarrito {
    @EmbeddedId
    private ItemCarritoId id;

    private int cantidad;
    private BigDecimal precioUnitario;
    private String moneda;

    @ManyToOne
    @MapsId("carritoId")
    @JoinColumn(name = "carrito_id")
    @JsonIgnoreProperties({ "usuario", "items" })
    private Carrito carrito;

    @ManyToOne
    @MapsId("productoId")
    @JoinColumn(name = "producto_id")
    @JsonIgnoreProperties({ "categoria" })
    private Producto producto;
}
