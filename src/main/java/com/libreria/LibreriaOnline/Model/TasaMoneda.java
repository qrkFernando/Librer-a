package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data 
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "tasas_moneda")
@IdClass(TasaMonedaId.class)
public class TasaMoneda {
    @Id private String monedaBase;
    @Id private String monedaObjetivo;
    @Id private LocalDate fecha;

    private BigDecimal tasa;
}
