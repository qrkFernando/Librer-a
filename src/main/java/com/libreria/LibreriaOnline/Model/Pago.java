package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data 
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "pagos")
public class Pago {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String proveedor;
    private String estado;
    private BigDecimal monto;
    private String moneda;
    private String transaccionId;
    private Instant creadoEn = Instant.now();

    @ManyToOne
    @JoinColumn(name = "pedido_id")
    @JsonIgnoreProperties({"usuario", "pagos", "items"})
    private Pedido pedido;
}
