package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.time.LocalDate;
import java.util.Objects;

@Embeddable
public class TasaMonedaId implements Serializable {
    private static final long serialVersionUID = 1L;
    
    private String monedaBase;
    private String monedaObjetivo;
    private LocalDate fecha;

    public TasaMonedaId() { }

    public TasaMonedaId(String monedaBase, String monedaObjetivo, LocalDate fecha) {
        this.monedaBase = monedaBase;
        this.monedaObjetivo = monedaObjetivo;
        this.fecha = fecha;
    }

    // Getters, Setters, equals, hashCode
    public String getMonedaBase() { return monedaBase; }
    public void setMonedaBase(String monedaBase) { this.monedaBase = monedaBase; }

    public String getMonedaObjetivo() { return monedaObjetivo; }
    public void setMonedaObjetivo(String monedaObjetivo) { this.monedaObjetivo = monedaObjetivo; }

    public LocalDate getFecha() { return fecha; }
    public void setFecha(LocalDate fecha) { this.fecha = fecha; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof TasaMonedaId)) return false;
        TasaMonedaId that = (TasaMonedaId) o;
        return Objects.equals(monedaBase, that.monedaBase)
            && Objects.equals(monedaObjetivo, that.monedaObjetivo)
            && Objects.equals(fecha, that.fecha);
    }

    @Override
    public int hashCode() {
        return Objects.hash(monedaBase, monedaObjetivo, fecha);
    }
}
