package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.Inventario;
import com.libreria.LibreriaOnline.Model.InventarioId;
import com.libreria.LibreriaOnline.Service.interfaces.InventarioService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventario")
@CrossOrigin(origins = "http://localhost:3000")
public class InventarioController {

    private final InventarioService inventarioService;

    public InventarioController(InventarioService inventarioService) {
        this.inventarioService = inventarioService;
    }

    @GetMapping
    public List<Inventario> listar() {
        return inventarioService.listar();
    }

    @GetMapping("/{productoId}")
    public List<Inventario> listarPorProducto(@PathVariable Long productoId) {
        return inventarioService.listarPorProducto(productoId);
    }

    @PutMapping("/ajustar")
    public void ajustarStock(@RequestParam Long productoId,
                             @RequestParam Long almacenId,
                             @RequestParam int cantidad) {
        inventarioService.ajustarStock(productoId, almacenId, cantidad);
    }

    @DeleteMapping("/{productoId}/{almacenId}")
    public void eliminar(@PathVariable Long productoId, @PathVariable Long almacenId) {
        inventarioService.eliminar(new InventarioId(productoId, almacenId));
    }
}

