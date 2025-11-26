package com.libreria.LibreriaOnline.Model;

import jakarta.persistence.*;
import lombok.*;

import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "roles")
public class Rol {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String nombre;

    @ManyToMany(mappedBy = "roles")
    @JsonIgnoreProperties({ "roles", "otpLogs" }) // evita que usuario vuelva a roles
    @JsonIgnore // 👈 ESTA ES LA CLAVE
    private Set<Usuario> usuarios;

    // 🔹 Definimos equals/hashCode seguros (basados solo en el ID)
    @Override
    public boolean equals(Object o) {
        if (this == o)
            return true;
        if (!(o instanceof Rol))
            return false;
        Rol rol = (Rol) o;
        return id != null && id.equals(rol.getId());
    }

    @Override
    public int hashCode() {
        return (id != null) ? id.hashCode() : 0;
    }
}
