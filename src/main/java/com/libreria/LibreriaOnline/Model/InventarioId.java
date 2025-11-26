package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class InventarioId implements Serializable {
    private static final long serialVersionUID = 1L;
    
    private Long productoId;
    private Long almacenId;

    public InventarioId() { }

    public InventarioId(Long productoId, Long almacenId) {
        this.productoId = productoId;
        this.almacenId = almacenId;
    }

    // Getters y Setters
    public Long getProductoId() { return productoId; }
    public void setProductoId(Long productoId) { this.productoId = productoId; }

    public Long getAlmacenId() { return almacenId; }
    public void setAlmacenId(Long almacenId) { this.almacenId = almacenId; }

    // equals() y hashCode() obligatorios
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof InventarioId)) return false;
        InventarioId that = (InventarioId) o;
        return Objects.equals(productoId, that.productoId) && Objects.equals(almacenId, that.almacenId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(productoId, almacenId);
    }
}
