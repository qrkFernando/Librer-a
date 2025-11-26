package com.libreria.LibreriaOnline.config;

import com.libreria.LibreriaOnline.Repository.VerificacionCorreoRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import java.time.Instant;

@Component
public class OtpCleanupScheduler {

    private final VerificacionCorreoRepository repo;

    public OtpCleanupScheduler(VerificacionCorreoRepository repo) {
        this.repo = repo;
    }

    // 🕒 Ejecuta cada hora
    @Scheduled(fixedRate = 60 * 60 * 1000)
    public void limpiarCodigosExpirados() {
        var ahora = Instant.now();
        var expirados = repo.findAll().stream()
                .filter(v -> v.getFechaExpiracion().isBefore(ahora))
                .toList();

        if (!expirados.isEmpty()) {
            repo.deleteAll(expirados);
            System.out.println("🧹 Eliminados " + expirados.size() + " códigos OTP expirados");
        }
    }
}

