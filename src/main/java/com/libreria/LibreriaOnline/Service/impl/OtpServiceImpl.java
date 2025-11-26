package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.OtpAuditLog;
import com.libreria.LibreriaOnline.Model.Usuario;
import com.libreria.LibreriaOnline.Model.VerificacionCorreo;
import com.libreria.LibreriaOnline.Repository.OtpAuditLogRepository;
import com.libreria.LibreriaOnline.Repository.UsuarioRepository;
import com.libreria.LibreriaOnline.Repository.VerificacionCorreoRepository;
import com.libreria.LibreriaOnline.Service.interfaces.OtpService;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Optional;
import java.util.Random;

@Service
public class OtpServiceImpl implements OtpService {

    private final VerificacionCorreoRepository verificacionRepo;
    private final UsuarioRepository usuarioRepo;
    private final JavaMailSender mailSender;
    private final OtpAuditLogRepository auditRepo;

    private static final SecureRandom RANDOM = new SecureRandom();

    public OtpServiceImpl(VerificacionCorreoRepository verificacionRepo,
                          UsuarioRepository usuarioRepo,
                          JavaMailSender mailSender,
                          OtpAuditLogRepository auditRepo) {
        this.verificacionRepo = verificacionRepo;
        this.usuarioRepo = usuarioRepo;
        this.mailSender = mailSender;
        this.auditRepo = auditRepo;
    }

    @Override
    public String generarYEnviarOTP(Usuario usuario) {
        // 🔹 Invalidar todos los códigos anteriores del usuario
        verificacionRepo.findByUsuario(usuario).forEach(v -> {
            v.setVerificado(true);
            verificacionRepo.save(v);
        });

        // 🔹 Generar nuevo código
        String codigo = String.format("%06d", new Random().nextInt(999999));

        // 🔹 Crear nueva verificación
        VerificacionCorreo ver = new VerificacionCorreo();
        ver.setUsuario(usuario);
        ver.setCodigo(codigo);
        ver.setFechaCreacion(Instant.now());
        ver.setFechaExpiracion(Instant.now().plus(10, ChronoUnit.MINUTES));
        ver.setVerificado(false);
        verificacionRepo.save(ver);

        // 🔹 Enviar correo real
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(usuario.getCorreo());
        message.setSubject("Código de verificación - Librería Online");
        message.setText("Tu código de verificación es: " + codigo + "\nExpira en 10 minutos.");
        mailSender.send(message);

        // 🔹 Intentar obtener información de la petición HTTP
        String ip = "Desconocida";
        String userAgent = "N/A";
        try {
            var request = ((ServletRequestAttributes) RequestContextHolder.currentRequestAttributes()).getRequest();
            ip = request.getRemoteAddr();
            userAgent = request.getHeader("User-Agent");
        } catch (Exception ignored) {
        }

        // 🔹 Registrar evento de auditoría
        OtpAuditLog log = OtpAuditLog.builder()
                .correo(usuario.getCorreo())
                .ipOrigen(ip)
                .userAgent(userAgent)
                .fechaSolicitud(Instant.now())
                .codigo(codigo)
                .exitoso(true)
                .usuario(usuario)
                .build();

        auditRepo.save(log);

        System.out.println("📧 OTP enviado a " + usuario.getCorreo() + ": " + codigo);
        System.out.println("📜 Auditoría OTP registrada: " + log);

        return codigo;
    }

    @Override
    public boolean verificarOTP(String codigo) {
        return verificacionRepo.findByCodigo(codigo)
                .filter(v -> !v.isVerificado())
                .filter(v -> v.getFechaExpiracion().isAfter(Instant.now()))
                .map(v -> {
                    v.setVerificado(true); // ✅ marca OTP como usado
                    verificacionRepo.save(v);

                    Usuario usuario = v.getUsuario();
                    usuario.setHabilitado(true); // habilita la cuenta
                    usuarioRepo.save(usuario);

                    System.out.println("✅ Usuario habilitado: " + usuario.getCorreo());
                    return true;
                })
                .orElse(false);
    }

    @Override
    public Optional<VerificacionCorreo> getByCodigo(String codigo) {
        return verificacionRepo.findByCodigo(codigo);
    }

    @Override
    public void save(VerificacionCorreo verificacion) {
        verificacionRepo.save(verificacion);
    }
}
