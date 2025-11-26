package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.Categoria;
import com.libreria.LibreriaOnline.Service.interfaces.CategoriaService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.libreria.LibreriaOnline.dto.CategoriaDTO;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/categorias")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class CategoriaController {

    private final CategoriaService categoriaService;
    private static final String UPLOAD_DIR = "uploads/";

    public CategoriaController(CategoriaService categoriaService) {
        this.categoriaService = categoriaService;
    }

    // 🔹 Listar categorías
   @GetMapping
public ResponseEntity<List<CategoriaDTO>> listar() {
    List<CategoriaDTO> categorias = categoriaService.listar();
    return ResponseEntity.ok(categorias);
}

    // 🔹 Crear categoría (con o sin imagen)
    @PostMapping(value = "/crear", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> crearCategoria(
            @RequestParam("nombre") String nombre,
            @RequestParam("slug") String slug,
            @RequestParam(value = "imagen", required = false) MultipartFile imagen
    ) {
        System.out.println("🟢 [BACKEND] Petición recibida en /api/admin/categorias/crear");
        System.out.println("➡️ Nombre: " + nombre);
        System.out.println("➡️ Slug: " + slug);
        System.out.println("➡️ Imagen: " + (imagen != null ? imagen.getOriginalFilename() : "sin imagen"));

        try {
            Categoria categoria = new Categoria();
            categoria.setNombre(nombre);
            categoria.setSlug(slug);

            // Subir imagen si existe
            if (imagen != null && !imagen.isEmpty()) {
                File dir = new File(UPLOAD_DIR);
                if (!dir.exists()) dir.mkdirs();

                String filename = System.currentTimeMillis() + "_" + imagen.getOriginalFilename();
                Path path = Paths.get(UPLOAD_DIR + filename);
                Files.write(path, imagen.getBytes());

                categoria.setImagen("http://localhost:8080/uploads/" + filename);
            }

            categoriaService.guardar(categoria);
            return ResponseEntity.ok(Map.of("mensaje", "✅ Categoría creada exitosamente"));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Error al crear la categoría: " + e.getMessage()));
        }
    }

    // 🔹 Eliminar categoría
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        categoriaService.eliminar(id);
        return ResponseEntity.ok(Map.of("mensaje", "🗑️ Categoría eliminada exitosamente"));
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
public ResponseEntity<?> actualizarCategoria(
        @PathVariable Long id,
        @RequestParam("nombre") String nombre,
        @RequestParam("slug") String slug,
        @RequestPart(value = "imagen", required = false) MultipartFile imagen
) {
    try {
        Categoria categoria = categoriaService.obtenerPorId(id)
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        categoria.setNombre(nombre);
        categoria.setSlug(slug);

        // 🔹 Si hay una nueva imagen, reemplázala
        if (imagen != null && !imagen.isEmpty()) {
            File dir = new File(UPLOAD_DIR);
            if (!dir.exists()) dir.mkdirs();

            String filename = System.currentTimeMillis() + "_" + imagen.getOriginalFilename();
            Path path = Paths.get(UPLOAD_DIR + filename);
            Files.write(path, imagen.getBytes());

            categoria.setImagen("http://localhost:8080/uploads/" + filename);
        }

        categoriaService.guardar(categoria);
        return ResponseEntity.ok(Map.of("mensaje", "✅ Categoría actualizada exitosamente"));

    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.internalServerError()
                .body(Map.of("error", "❌ Error al actualizar categoría: " + e.getMessage()));
    }
}
}