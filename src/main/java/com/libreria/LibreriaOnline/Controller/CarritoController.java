package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.Carrito;
import com.libreria.LibreriaOnline.Model.ItemCarrito;
import com.libreria.LibreriaOnline.Model.Usuario;
import com.libreria.LibreriaOnline.Service.interfaces.CarritoService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/carritos")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class CarritoController {

    private final CarritoService carritoService;

    public CarritoController(CarritoService carritoService) {
        this.carritoService = carritoService;
    }

    // 🔹 Obtener carrito actual del usuario
    @GetMapping("/{usuarioId}")
public Map<String, Object> obtenerCarritoUsuario(@PathVariable Long usuarioId) {
    Carrito carrito = carritoService.obtenerCarritoAbiertoPorUsuario(usuarioId)
            .orElseGet(() -> {
                Carrito nuevo = new Carrito();
                nuevo.setUsuario(new Usuario(usuarioId));
                nuevo.setEstado("ABIERTO");
                return carritoService.guardar(nuevo);
            });

    return Map.of(
        "id", carrito.getId(),
        "estado", carrito.getEstado()
    );
}


    // 🔹 Agregar producto (crea el carrito si no existe)
    @PostMapping("/usuario/{usuarioId}/agregar/{productoId}")
public ItemCarrito agregarProductoPorUsuario(
        @PathVariable Long usuarioId,
        @PathVariable Long productoId,
        @RequestParam int cantidad) {
    // buscar o crear carrito automáticamente
    var carrito = carritoService.obtenerCarritoAbiertoPorUsuario(usuarioId)
            .orElseGet(() -> {
                Carrito nuevo = new Carrito();
                nuevo.setUsuario(new Usuario(usuarioId)); // usa constructor con ID
                nuevo.setEstado("ABIERTO");
                return carritoService.guardar(nuevo);
            });

    return carritoService.agregarProducto(carrito.getId(), productoId, cantidad);
}

    // 🔹 Listar productos del carrito
    @GetMapping("/{carritoId}/items")
    public List<ItemCarrito> listarItems(@PathVariable Long carritoId) {
        return carritoService.obtenerItems(carritoId);
    }

    // 🔹 Eliminar un producto del carrito
@DeleteMapping("/{carritoId}/eliminar/{productoId}")
public ResponseEntity<?> eliminarProducto(@PathVariable Long carritoId, @PathVariable Long productoId) {
    try {
        carritoService.eliminarProducto(carritoId, productoId);
        return ResponseEntity.ok(Map.of("mensaje", "Producto eliminado correctamente"));
    } catch (Exception e) {
        return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
    }
}

// 🔹 Vaciar carrito
@DeleteMapping("/{carritoId}/vaciar")
public ResponseEntity<?> vaciarCarrito(@PathVariable Long carritoId) {
    try {
        carritoService.vaciarCarrito(carritoId);
        return ResponseEntity.ok(Map.of("mensaje", "Carrito vaciado correctamente"));
    } catch (Exception e) {
        return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
    }
}

}
