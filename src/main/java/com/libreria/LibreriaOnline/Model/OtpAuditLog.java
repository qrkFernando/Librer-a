package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "otp_audit_log")
public class OtpAuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String correo;           // correo del usuario
    private String ipOrigen;         // IP desde donde se generó
    private String userAgent;        // navegador o dispositivo
    private Instant fechaSolicitud;  // cuándo se solicitó

    @Column(length = 20)
    private String codigo;           // el código generado

    private boolean exitoso;         // si el envío fue exitoso o falló

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id")
    @JsonIgnoreProperties({
        "roles", "otpLogs", "claveHash", "telefono", "correo", 
        "createdAt", "updatedAt", "hibernateLazyInitializer"
    })
    private Usuario usuario;
}
