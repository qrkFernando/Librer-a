package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class ItemCarritoId implements Serializable {
    private static final long serialVersionUID = 1L;
    
    private Long carritoId;
    private Long productoId;

    public ItemCarritoId() { }

    public ItemCarritoId(Long carritoId, Long productoId) {
        this.carritoId = carritoId;
        this.productoId = productoId;
    }

    // Getters, Setters, equals, hashCode
    public Long getCarritoId() { return carritoId; }
    public void setCarritoId(Long carritoId) { this.carritoId = carritoId; }

    public Long getProductoId() { return productoId; }
    public void setProductoId(Long productoId) { this.productoId = productoId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ItemCarritoId)) return false;
        ItemCarritoId that = (ItemCarritoId) o;
        return Objects.equals(carritoId, that.carritoId) && Objects.equals(productoId, that.productoId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(carritoId, productoId);
    }
}
