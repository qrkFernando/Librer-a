package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.Transportista;
import com.libreria.LibreriaOnline.Service.interfaces.TransportistaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/transportistas")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class TransportistaController {

    private final TransportistaService service;

    public TransportistaController(TransportistaService service) {
        this.service = service;
    }

    @GetMapping
    public List<Transportista> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public Transportista obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PostMapping
    public Transportista crear(@RequestBody Transportista transportista) {
        return service.crear(transportista);
    }

    @PutMapping("/{id}")
    public Transportista actualizar(@PathVariable Long id,
                                    @RequestBody Transportista transportista) {
        return service.actualizar(id, transportista);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }

    @PostMapping("/crear-por-defecto")
    public ResponseEntity<?> crearPorDefecto() {
        try {
            System.out.println("🚚 Creando transportistas por defecto...");
            
            // Verificar si ya existen transportistas
            List<Transportista> existentes = service.listar();
            if (!existentes.isEmpty()) {
                return ResponseEntity.ok(Map.of(
                    "mensaje", "Ya existen transportistas", 
                    "cantidad", existentes.size(),
                    "transportistas", existentes
                ));
            }

            // Crear transportistas por defecto
            Transportista t1 = new Transportista();
            t1.setNombre("Express Delivery");
            t1.setCodigoServicio("EXP001");
            t1.setActivo(true);
            service.crear(t1);

            Transportista t2 = new Transportista();
            t2.setNombre("Fast Shipping");
            t2.setCodigoServicio("FST002");
            t2.setActivo(true);
            service.crear(t2);

            Transportista t3 = new Transportista();
            t3.setNombre("Standard Post");
            t3.setCodigoServicio("STD003");
            t3.setActivo(true);
            service.crear(t3);

            List<Transportista> nuevos = service.listar();
            System.out.println("✅ Transportistas creados: " + nuevos.size());
            
            return ResponseEntity.ok(Map.of(
                "mensaje", "Transportistas creados correctamente",
                "cantidad", nuevos.size(),
                "transportistas", nuevos
            ));

        } catch (Exception e) {
            System.err.println("❌ Error al crear transportistas: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }
}
