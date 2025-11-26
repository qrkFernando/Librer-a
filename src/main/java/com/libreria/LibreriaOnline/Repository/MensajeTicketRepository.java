package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.libreria.LibreriaOnline.Model.MensajeTicket;

import java.util.List;

public interface MensajeTicketRepository extends JpaRepository<MensajeTicket, Long> {
    List<MensajeTicket> findByTicketId(Long ticketId);
}
