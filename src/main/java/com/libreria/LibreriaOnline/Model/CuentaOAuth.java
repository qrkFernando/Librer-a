package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor 
@Entity
@Table(name = "cuentas_oauth")
public class CuentaOAuth {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String proveedor;
    @Column(name = "proveedor_usuario_id")
    private String proveedorUsuarioId;
    private Instant creadoEn = Instant.now();

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;
}
