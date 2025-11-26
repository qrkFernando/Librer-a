package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.MensajeTicket;
import com.libreria.LibreriaOnline.Model.Ticket;
import com.libreria.LibreriaOnline.Service.interfaces.TicketService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:3000")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    @GetMapping
    public List<Ticket> listar() {
        return ticketService.listar();
    }

    @GetMapping("/{id}")
    public Ticket obtenerPorId(@PathVariable Long id) {
        return ticketService.obtenerPorId(id)
                .orElseThrow(() -> new RuntimeException("Ticket no encontrado"));
    }

    @PostMapping
    public Ticket crear(@RequestBody Ticket ticket) {
        return ticketService.guardar(ticket);
    }

    @PutMapping("/{id}")
    public Ticket actualizar(@PathVariable Long id, @RequestBody Ticket ticket) {
        return ticketService.actualizar(id, ticket);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        ticketService.eliminar(id);
    }

    @GetMapping("/usuario/{usuarioId}")
    public List<Ticket> listarPorUsuario(@PathVariable Long usuarioId) {
        return ticketService.listarPorUsuario(usuarioId);
    }

    @PostMapping("/{ticketId}/mensaje")
    public MensajeTicket agregarMensaje(@PathVariable Long ticketId,
                                        @RequestParam Long usuarioId,
                                        @RequestParam String mensaje) {
        return ticketService.agregarMensaje(ticketId, usuarioId, mensaje);
    }

    @GetMapping("/{ticketId}/mensajes")
    public List<MensajeTicket> listarMensajes(@PathVariable Long ticketId) {
        return ticketService.listarMensajes(ticketId);
    }
}
