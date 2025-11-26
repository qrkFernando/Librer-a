package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.libreria.LibreriaOnline.Model.Carrito;
import java.util.Optional;

public interface CarritoRepository extends JpaRepository<Carrito, Long> {
    Optional<Carrito> findByUsuarioIdAndEstado(Long usuarioId, String estado);
}
