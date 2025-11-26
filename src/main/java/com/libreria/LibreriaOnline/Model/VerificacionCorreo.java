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
@Table(name = "verificaciones_correo")
public class VerificacionCorreo {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String codigo;
    // Fecha en que se generó el código
    @Column(name = "fecha_creacion", nullable = false)
    private Instant fechaCreacion;

    // Fecha en que expira el código (10 minutos, por ejemplo)
    @Column(name = "fecha_expiracion", nullable = false)
    private Instant fechaExpiracion;

    // Si el usuario ya confirmó su correo
    @Column(nullable = false)
    private boolean verificado;

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;
}
