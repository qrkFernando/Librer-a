package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.libreria.LibreriaOnline.Model.Rol;

public interface RolRepository extends JpaRepository<Rol, Long> {
    Rol findByNombre(String nombre);
}
