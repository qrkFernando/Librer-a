package com.libreria.LibreriaOnline.Service.interfaces;


import com.libreria.LibreriaOnline.Model.Ticket;
import com.libreria.LibreriaOnline.Model.MensajeTicket;

import java.util.List;

public interface TicketService extends CrudService<Ticket, Long> {
    List<Ticket> listarPorUsuario(Long usuarioId);
    MensajeTicket agregarMensaje(Long ticketId, Long usuarioId, String mensaje);
    List<MensajeTicket> listarMensajes(Long ticketId);
}
