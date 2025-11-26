package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.List;
import java.util.Set;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "usuarios")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre_usuario", unique = true)
    private String nombreUsuario;

    @Column(unique = true)
    private String correo;

    @Column(unique = true)
    private String telefono;

    @Column(name = "clave_hash", nullable = false)
    private String claveHash;

    private boolean habilitado = false;
    private Instant creadoEn = Instant.now();

    // ROLES
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "usuarios_roles",
        joinColumns = @JoinColumn(name = "usuario_id"),
        inverseJoinColumns = @JoinColumn(name = "rol_id")
    )
    @JsonIgnoreProperties({ "usuarios" })
    private Set<Rol> roles;

    // LOGS
    @OneToMany(mappedBy = "usuario", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnoreProperties({ "usuario", "hibernateLazyInitializer" })
    private List<OtpAuditLog> otpLogs;

    // 🔥 SOLUCIÓN: EVITAR CICLOS CON PEDIDOS
    @OneToMany(mappedBy = "usuario", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Pedido> pedidos;

    // Constructor adicional para usar solo con ID
    public Usuario(Long id) { 
        this.id = id; 
    }
}
