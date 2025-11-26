package com.libreria.LibreriaOnline.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.libreria.LibreriaOnline.Repository.OtpAuditLogRepository;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final OtpAuditLogRepository auditRepo;

    // ✅ Constructor para inyectar el repositorio
    public AdminController(OtpAuditLogRepository auditRepo) {
        this.auditRepo = auditRepo;
    }

    // 🔹 Dashboard principal
    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> dashboard() {
        return ResponseEntity.ok(Map.of(
                "mensaje", "Bienvenido al panel de administración 👑",
                "stats", Map.of(
                        "usuarios", 124,
                        "ventasHoy", 37,
                        "librosActivos", 482
                )
        ));
    }

    // 🔹 Notificación de ejemplo
    @PostMapping("/notificar")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> enviarNotificacion(@RequestBody Map<String, String> data) {
        String mensaje = data.get("mensaje");
        return ResponseEntity.ok(Map.of(
                "resultado", "Notificación enviada ✅",
                "contenido", mensaje
        ));
    }

    // 🔹 Consultar registros de auditoría OTP
    @GetMapping("/otp-logs")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getOtpLogs() {
        var logs = auditRepo.findAll();
        return ResponseEntity.ok(logs);
    }
}
