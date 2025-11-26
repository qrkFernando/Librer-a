package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "pedidos")
public class Pedido {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "numero_pedido", unique = true)
    private String numeroPedido;

    private String estado;
    private BigDecimal montoTotal;
    private String moneda;
    private String metodoEnvio;
    private Instant creadoEn = Instant.now();

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    @OneToMany(mappedBy = "pedido")
    @JsonIgnoreProperties({"pedido"})
    private Set<ItemPedido> items;

    @OneToMany(mappedBy = "pedido")
    @JsonIgnoreProperties({"pedido"})
    private Set<Pago> pagos;
}

