package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "envios")
public class Envio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String numeroSeguimiento;
    private String estado;
    private Instant enviadoEn;
    private Instant entregadoEn;

    @ManyToOne
    @JoinColumn(name = "pedido_id")
    @JsonIgnoreProperties({"usuario", "items", "pagos"})
    private Pedido pedido;

    @ManyToOne
    @JoinColumn(name = "transportista_id")
    private Transportista transportista;
}
