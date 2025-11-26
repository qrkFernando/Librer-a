package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.dto.auth.*;
import com.libreria.LibreriaOnline.Model.Rol;
import com.libreria.LibreriaOnline.Model.Usuario;
import com.libreria.LibreriaOnline.Repository.RolRepository;
import com.libreria.LibreriaOnline.Repository.UsuarioRepository;
import com.libreria.LibreriaOnline.Service.interfaces.OtpService;
import com.libreria.LibreriaOnline.security.JwtUtil;
import com.libreria.LibreriaOnline.security.UserDetailsServiceImpl;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authManager;
    private final JwtUtil jwtUtil;
    private final UsuarioRepository usuarioRepo;
    private final RolRepository rolRepo;
    private final PasswordEncoder encoder;
    private final UserDetailsServiceImpl userDetails;
    private final OtpService otpService;

    public AuthController(AuthenticationManager authManager, JwtUtil jwtUtil,
            UsuarioRepository usuarioRepo, RolRepository rolRepo,
            PasswordEncoder encoder, UserDetailsServiceImpl userDetails,
            OtpService otpService) {
        this.authManager = authManager;
        this.jwtUtil = jwtUtil;
        this.usuarioRepo = usuarioRepo;
        this.rolRepo = rolRepo;
        this.encoder = encoder;
        this.userDetails = userDetails;
        this.otpService = otpService;
    }

    // 🔹 REGISTRO
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest r, BindingResult result) {
        try {
            if (result.hasErrors()) {
                Map<String, String> errores = new HashMap<>();
                result.getFieldErrors().forEach(e -> errores.put(e.getField(), e.getDefaultMessage()));
                return ResponseEntity.badRequest().body(Map.of("mensaje", "Error de validación", "errores", errores));
            }

            if (usuarioRepo.existsByCorreo(r.getCorreo())) {
                return ResponseEntity.status(409).body(Map.of("mensaje", "El correo ya está registrado"));
            }

            Usuario u = new Usuario();
            u.setNombreUsuario(r.getNombreUsuario());
            u.setCorreo(r.getCorreo());
            u.setTelefono(r.getTelefono());
            u.setClaveHash(encoder.encode(r.getPassword()));
            u.setHabilitado(false);

            Rol customer = rolRepo.findByNombre("CUSTOMER");
            if (customer == null) {
                return ResponseEntity.badRequest().body(Map.of("mensaje", "El rol CUSTOMER no existe"));
            }

            u.setRoles(Set.of(customer));
            usuarioRepo.save(u);

            // Envío OTP
            otpService.generarYEnviarOTP(u);

            return ResponseEntity.ok(Map.of(
                    "mensaje", "Usuario registrado correctamente. Se envió el código de verificación al correo.",
                    "correo", u.getCorreo()));

        } catch (Exception e) {
            e.printStackTrace(); // 👈 Esto mostrará la excepción real
            return ResponseEntity.status(500).body(Map.of(
                    "mensaje", "Error interno al registrar usuario",
                    "error", e.getClass().getSimpleName(),
                    "detalle", e.getMessage()));
        }
    }

    // 🔹 LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest login) {
        var token = new UsernamePasswordAuthenticationToken(login.getIdentificador(), login.getPassword());
        authManager.authenticate(token);

        var ud = userDetails.loadUserByUsername(login.getIdentificador());
        var claims = Map.<String, Object>of("roles", ud.getAuthorities().toString());
        var access = jwtUtil.generateAccessToken(ud.getUsername(), claims);
        var refresh = jwtUtil.generateRefreshToken(ud.getUsername());
        return ResponseEntity.ok(new AuthResponse(access, refresh));
    }

    // 🔹 REFRESH TOKEN
    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@RequestParam String refreshToken) {
        var subject = jwtUtil.getSubject(refreshToken);
        var ud = userDetails.loadUserByUsername(subject);
        var access = jwtUtil.generateAccessToken(ud.getUsername(), Map.of("roles", ud.getAuthorities().toString()));
        var newRefresh = jwtUtil.generateRefreshToken(ud.getUsername());
        return ResponseEntity.ok(new AuthResponse(access, newRefresh));
    }

    // 🔹 DATOS DEL USUARIO ACTUAL
    @GetMapping("/me")
    public ResponseEntity<?> me(@RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body(Map.of("error", "Token no proporcionado o inválido"));
        }

        String token = authHeader.substring(7);
        String username = jwtUtil.getSubject(token);

        var usuario = usuarioRepo.findByCorreo(username)
                .orElseGet(() -> usuarioRepo.findByNombreUsuario(username)
                        .orElseThrow(() -> new RuntimeException("Usuario no encontrado")));

        return ResponseEntity.ok(Map.of(
                "id", usuario.getId(),
                "nombreUsuario", usuario.getNombreUsuario(),
                "correo", usuario.getCorreo(),
                "telefono", usuario.getTelefono(),
                "roles", usuario.getRoles().stream().map(Rol::getNombre).toList()));
    }

    // 🔹 VERIFICAR CORREO (OTP)
    @PostMapping("/verify-email")
    public ResponseEntity<?> verificarCorreo(@RequestParam String codigo) {
        boolean ok = otpService.verificarOTP(codigo);
        if (ok) {
            return ResponseEntity.ok(Map.of("message", "Correo verificado correctamente ✅"));
        } else {
            return ResponseEntity.badRequest().body(Map.of("message", "Código inválido o expirado ❌"));
        }
    }

    @PostMapping("/resend-otp")
    public ResponseEntity<?> reenviarOTP(@RequestParam String correo) {
        var usuario = usuarioRepo.findByCorreo(correo)
                .orElse(null);

        if (usuario == null) {
            return ResponseEntity.badRequest().body(Map.of(
                    "mensaje", "No existe un usuario con ese correo."));
        }

        if (usuario.isHabilitado()) {
            return ResponseEntity.badRequest().body(Map.of(
                    "mensaje", "El usuario ya está verificado."));
        }

        otpService.generarYEnviarOTP(usuario);

        return ResponseEntity.ok(Map.of(
                "mensaje", "Se ha reenviado un nuevo código de verificación al correo.",
                "correo", usuario.getCorreo()));
    }

    // 🔹 RESTABLECER CONTRASEÑA
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        try {
            var usuarioOpt = usuarioRepo.findByCorreo(request.getCorreo());
            if (usuarioOpt.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("mensaje", "No existe un usuario con ese correo."));
            }

            var usuario = usuarioOpt.get();

            // ✅ Validar el código OTP
            var verificacionOpt = otpService.getByCodigo(request.getCodigo());
            if (verificacionOpt.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("mensaje", "Código inválido o expirado ❌"));
            }

            var verificacion = verificacionOpt.get();

            if (!verificacion.getUsuario().equals(usuario)) {
                return ResponseEntity.badRequest().body(Map.of("mensaje", "El código no pertenece a este usuario."));
            }

            if (verificacion.getFechaExpiracion().isBefore(java.time.Instant.now())) {
                return ResponseEntity.badRequest().body(Map.of("mensaje", "El código ha expirado ❌"));
            }

            // 🔒 Actualizar contraseña y habilitar cuenta (si aún no lo está)
            usuario.setClaveHash(encoder.encode(request.getNuevaPassword()));
            usuario.setHabilitado(true); // 👈 habilita el usuario al recuperar contraseña
            usuarioRepo.save(usuario);

            // ✅ Marcar el código como usado
            verificacion.setVerificado(true);
            otpService.save(verificacion);

            return ResponseEntity.ok(Map.of("mensaje", "Contraseña restablecida correctamente ✅"));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(Map.of(
                    "mensaje", "Error interno al restablecer contraseña",
                    "error", e.getMessage()));
        }
    }

}
