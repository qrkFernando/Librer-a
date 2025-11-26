package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.Envio;
import com.libreria.LibreriaOnline.Model.Transportista;
import com.libreria.LibreriaOnline.dto.EnvioDTO;
import com.libreria.LibreriaOnline.Service.interfaces.EnvioService;
import com.libreria.LibreriaOnline.Service.interfaces.TransportistaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/envios")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class EnvioController {

    private final EnvioService envioService;
    private final TransportistaService transportistaService;

    public EnvioController(EnvioService envioService, TransportistaService transportistaService) {
        this.envioService = envioService;
        this.transportistaService = transportistaService;
    }

    // Convertir entity → DTO
    private EnvioDTO toDTO(Envio e) {
        if (e == null) return null;

        EnvioDTO dto = new EnvioDTO();
        dto.setId(e.getId());
        dto.setNumeroSeguimiento(e.getNumeroSeguimiento());
        dto.setEstado(e.getEstado());
        dto.setEnviadoEn(e.getEnviadoEn());
        dto.setEntregadoEn(e.getEntregadoEn());
        dto.setTransportistaNombre(
            e.getTransportista() != null ? e.getTransportista().getNombre() : null
        );
        return dto;
    }

    @GetMapping
    public List<EnvioDTO> listar() {
        return envioService.listar().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/pedido/{pedidoId}")
    public ResponseEntity<?> obtenerPorPedido(@PathVariable Long pedidoId) {
        Envio envio = envioService.obtenerPorPedido(pedidoId);
        return ResponseEntity.ok(toDTO(envio));
    }

    @PutMapping("/{envioId}/estado")
    public EnvioDTO actualizarEstado(
            @PathVariable Long envioId,
            @RequestBody java.util.Map<String, String> body) {

        String nuevoEstado = body.get("estado");
        Envio actualizado = envioService.actualizarEstado(envioId, nuevoEstado);
        return toDTO(actualizado);
    }

    // Asignar transportista a un pedido
    @PutMapping("/pedido/{pedidoId}/asignar-transportista")
    public ResponseEntity<?> asignarTransportista(
            @PathVariable Long pedidoId,
            @RequestParam Long transportistaId) {
        try {
            System.out.println("🚚 Asignando transportista " + transportistaId + " al pedido " + pedidoId);
            
            Transportista transportista = transportistaService.obtenerPorId(transportistaId)
                    .orElseThrow(() -> new RuntimeException("Transportista no encontrado"));
            
            envioService.asignarTransportista(pedidoId, transportista);
            
            return ResponseEntity.ok(Map.of(
                "mensaje", "Transportista asignado correctamente",
                "transportista", transportista.getNombre(),
                "pedidoId", pedidoId
            ));
        } catch (Exception e) {
            System.err.println("❌ Error al asignar transportista: " + e.getMessage());
            return ResponseEntity.status(500)
                    .body(Map.of("error", "Error al asignar transportista: " + e.getMessage()));
        }
    }

    // Listar todos los transportistas
    @GetMapping("/transportistas")
    public ResponseEntity<List<Transportista>> listarTransportistas() {
        try {
            List<Transportista> transportistas = transportistaService.listar();
            return ResponseEntity.ok(transportistas);
        } catch (Exception e) {
            System.err.println("❌ Error al listar transportistas: " + e.getMessage());
            return ResponseEntity.status(500).body(null);
        }
    }
}
