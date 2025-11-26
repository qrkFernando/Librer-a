package com.libreria.LibreriaOnline.Repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.libreria.LibreriaOnline.Model.Ticket;

import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
    List<Ticket> findByUsuarioId(Long usuarioId);
}
