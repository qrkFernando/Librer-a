package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.libreria.LibreriaOnline.Model.TasaMoneda;
import com.libreria.LibreriaOnline.Model.TasaMonedaId;

import java.time.LocalDate;
import java.util.Optional;

public interface TasaMonedaRepository extends JpaRepository<TasaMoneda, TasaMonedaId> {
    Optional<TasaMoneda> findByMonedaBaseAndMonedaObjetivoAndFecha(String base, String objetivo, LocalDate fecha);
}
