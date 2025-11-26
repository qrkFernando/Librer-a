package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.*;
import com.libreria.LibreriaOnline.Repository.MensajeTicketRepository;
import com.libreria.LibreriaOnline.Repository.TicketRepository;
import com.libreria.LibreriaOnline.Repository.UsuarioRepository;
import com.libreria.LibreriaOnline.Service.interfaces.TicketService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class TicketServiceImpl implements TicketService {

    private final TicketRepository ticketRepository;
    private final MensajeTicketRepository mensajeTicketRepository;
    private final UsuarioRepository usuarioRepository;

    public TicketServiceImpl(TicketRepository ticketRepository,
                             MensajeTicketRepository mensajeTicketRepository,
                             UsuarioRepository usuarioRepository) {
        this.ticketRepository = ticketRepository;
        this.mensajeTicketRepository = mensajeTicketRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public List<Ticket> listar() {
        return ticketRepository.findAll();
    }

    @Override
    public Optional<Ticket> obtenerPorId(Long id) {
        return ticketRepository.findById(id);
    }

    @Override
    public Ticket guardar(Ticket ticket) {
        return ticketRepository.save(ticket);
    }

    @Override
    public Ticket actualizar(Long id, Ticket ticket) {
        return ticketRepository.findById(id)
                .map(t -> {
                    t.setEstado(ticket.getEstado());
                    t.setAsunto(ticket.getAsunto());
                    return ticketRepository.save(t);
                })
                .orElseThrow(() -> new RuntimeException("Ticket no encontrado"));
    }

    @Override
    public void eliminar(Long id) {
        ticketRepository.deleteById(id);
    }

    @Override
    public List<Ticket> listarPorUsuario(Long usuarioId) {
        return ticketRepository.findByUsuarioId(usuarioId);
    }

    @Override
    public MensajeTicket agregarMensaje(Long ticketId, Long usuarioId, String mensaje) {
        var ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket no encontrado"));
        var usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        var nuevoMensaje = new MensajeTicket();
        nuevoMensaje.setTicket(ticket);
        nuevoMensaje.setUsuario(usuario);
        nuevoMensaje.setMensaje(mensaje);
        nuevoMensaje.setCreadoEn(Instant.now());
        return mensajeTicketRepository.save(nuevoMensaje);
    }

    @Override
    public List<MensajeTicket> listarMensajes(Long ticketId) {
        return mensajeTicketRepository.findByTicketId(ticketId);
    }
}
