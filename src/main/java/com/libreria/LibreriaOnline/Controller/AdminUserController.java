package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.Usuario;
import com.libreria.LibreriaOnline.Service.interfaces.UsuarioService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/usuarios")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {

    private final UsuarioService usuarioService;

    public AdminUserController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    // 🔹 Listar todos los usuarios
    @GetMapping
    public List<Usuario> listarUsuarios() {
        return usuarioService.listar();
    }

    // 🔹 Obtener usuario por ID
    @GetMapping("/{id}")
    public ResponseEntity<Usuario> obtenerUsuario(@PathVariable Long id) {
        return usuarioService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 🔹 Habilitar/Deshabilitar usuario
    @PutMapping("/{id}/toggle")
    public ResponseEntity<?> toggleUsuario(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> payload) {
        
        try {
            Usuario usuario = usuarioService.obtenerPorId(id)
                    .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
            
            boolean nuevoEstado = payload.get("habilitado");
            usuario.setHabilitado(nuevoEstado);
            usuarioService.guardar(usuario);
            
            return ResponseEntity.ok(Map.of(
                "mensaje", "Estado del usuario actualizado correctamente",
                "usuario", usuario.getNombreUsuario(),
                "habilitado", nuevoEstado
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Error al actualizar usuario: " + e.getMessage()));
        }
    }

    // 🔹 Eliminar usuario (desactivar)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarUsuario(@PathVariable Long id) {
        try {
            Usuario usuario = usuarioService.obtenerPorId(id)
                    .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
            
            usuario.setHabilitado(false);
            usuarioService.guardar(usuario);
            
            return ResponseEntity.ok(Map.of(
                "mensaje", "Usuario desactivado correctamente"
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Error al desactivar usuario: " + e.getMessage()));
        }
    }

    // 🔹 Buscar usuarios por nombre o email
    @GetMapping("/buscar")
    public List<Usuario> buscarUsuarios(@RequestParam String query) {
        return usuarioService.buscarPorNombreOEmail(query);
    }

    // 🔹 Estadísticas de usuarios
    @GetMapping("/estadisticas")
    public ResponseEntity<?> obtenerEstadisticas() {
        List<Usuario> todos = usuarioService.listar();
        long activos = todos.stream().filter(Usuario::isHabilitado).count();
        long inactivos = todos.size() - activos;
        
        return ResponseEntity.ok(Map.of(
            "total", todos.size(),
            "activos", activos,
            "inactivos", inactivos,
            "registrosRecientes", todos.stream()
                .filter(u -> u.getCreadoEn().isAfter(
                    java.time.Instant.now().minus(30, java.time.temporal.ChronoUnit.DAYS)))
                .count()
        ));
    }
}