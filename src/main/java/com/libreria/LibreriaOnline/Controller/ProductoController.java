package com.libreria.LibreriaOnline.Controller;

import com.libreria.LibreriaOnline.Model.Categoria;
import com.libreria.LibreriaOnline.Model.Producto;
import com.libreria.LibreriaOnline.Service.interfaces.CategoriaService;
import com.libreria.LibreriaOnline.Service.interfaces.ProductoService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/productos")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ProductoController {

    private final ProductoService productoService;
    private final CategoriaService categoriaService;

    // 📂 Directorio donde se guardan las imágenes
    private static final String UPLOAD_DIR = "D:/ATAHUALPA/LibreriaOnline/uploads/";

    public ProductoController(ProductoService productoService, CategoriaService categoriaService) {
        this.productoService = productoService;
        this.categoriaService = categoriaService;
    }

    // 🔹 Listar todos los productos
    @GetMapping
    public List<Producto> listar() {
        return productoService.listar();
    }

    // 🔹 Obtener producto por ID
    @GetMapping("/{id}")
    public ResponseEntity<Producto> obtenerPorId(@PathVariable Long id) {
        return productoService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 🔹 Crear producto con imagen y categoría
    @PostMapping(value = "/crear", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> crearProducto(
            @RequestParam("titulo") String titulo,
            @RequestParam("autor") String autor,
            @RequestParam(value = "descripcion", required = false) String descripcion,
            @RequestParam("precio") Double precio,
            @RequestParam("moneda") String moneda,
            @RequestParam(value = "stock", required = false, defaultValue = "0") Integer stock,
            @RequestParam("categoriaId") Long categoriaId,
            @RequestPart(value = "imagen", required = false) MultipartFile imagen
    ) {
        System.out.println("🟢 [BACKEND] Creando producto: " + titulo);

        try {
            Producto producto = new Producto();
            producto.setSku("SKU-" + System.currentTimeMillis()); // 🔹 SKU autogenerado único
            producto.setTitulo(titulo);
            producto.setAutor(autor);
            producto.setDescripcion(descripcion);
            producto.setPrecio(BigDecimal.valueOf(precio));
            producto.setMoneda(moneda);
            producto.setStock(stock);

            Categoria categoria = categoriaService.obtenerPorId(categoriaId)
                    .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
            producto.setCategoria(categoria);

            // 📸 Guardar imagen si se envía
            if (imagen != null && !imagen.isEmpty()) {
                File dir = new File(UPLOAD_DIR);
                if (!dir.exists()) dir.mkdirs();

                String filename = System.currentTimeMillis() + "_" + imagen.getOriginalFilename();
                Path path = Paths.get(UPLOAD_DIR + filename);
                Files.write(path, imagen.getBytes());

                producto.setImagen("http://localhost:8080/uploads/" + filename);
            }

            productoService.guardar(producto);
            return ResponseEntity.ok(Map.of("mensaje", "✅ Libro creado correctamente"));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(Map.of("error", "Error al crear producto: " + e.getMessage()));
        }
    }

    // 🔹 Actualizar producto
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> actualizarProducto(
            @PathVariable Long id,
            @RequestParam("titulo") String titulo,
            @RequestParam("autor") String autor,
            @RequestParam(value = "descripcion", required = false) String descripcion,
            @RequestParam("precio") Double precio,
            @RequestParam("moneda") String moneda,
            @RequestParam(value = "stock", required = false, defaultValue = "0") Integer stock,
            @RequestParam("categoriaId") Long categoriaId,
            @RequestPart(value = "imagen", required = false) MultipartFile imagen
    ) {
        System.out.println("🟢 [BACKEND] Actualizando producto con ID: " + id);

        try {
            Producto producto = productoService.obtenerPorId(id)
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            producto.setTitulo(titulo);
            producto.setAutor(autor);
            producto.setDescripcion(descripcion);
            producto.setPrecio(BigDecimal.valueOf(precio));
            producto.setMoneda(moneda);
            producto.setStock(stock != null ? stock: 0);

            Categoria categoria = categoriaService.obtenerPorId(categoriaId)
                    .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
            producto.setCategoria(categoria);

            // 📸 Si hay nueva imagen, reemplazarla
            if (imagen != null && !imagen.isEmpty()) {
                File dir = new File(UPLOAD_DIR);
                if (!dir.exists()) dir.mkdirs();

                String filename = System.currentTimeMillis() + "_" + imagen.getOriginalFilename();
                Path path = Paths.get(UPLOAD_DIR + filename);
                Files.write(path, imagen.getBytes());

                producto.setImagen("http://localhost:8080/uploads/" + filename);
            }

            productoService.guardar(producto);
            return ResponseEntity.ok(Map.of("mensaje", "✅ Libro actualizado correctamente"));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(Map.of("error", "Error al actualizar producto: " + e.getMessage()));
        }
    }

    // 🔹 Eliminar producto
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        productoService.eliminar(id);
        return ResponseEntity.ok(Map.of("mensaje", "🗑️ Libro eliminado correctamente"));
    }

    // 🔹 Listar productos por categoría
    @GetMapping("/categoria/{categoriaId}")
    public List<Producto> listarPorCategoria(@PathVariable Long categoriaId) {
        return productoService.listarPorCategoria(categoriaId);
    }

    // 🔹 Listar productos activos
    @GetMapping("/activos")
    public List<Producto> listarActivos() {
        return productoService.listarActivos();
    }

    // 🔹 Actualizar solo stock de un producto
    @PutMapping("/{id}/stock")
    public ResponseEntity<?> actualizarStock(
            @PathVariable Long id,
            @RequestParam Integer nuevoStock) {
        try {
            Producto producto = productoService.obtenerPorId(id)
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
            
            producto.setStock(nuevoStock);
            productoService.guardar(producto);
            
            return ResponseEntity.ok(Map.of(
                "mensaje", "✅ Stock actualizado correctamente", 
                "producto", producto.getTitulo(),
                "nuevoStock", nuevoStock
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Error al actualizar stock: " + e.getMessage()));
        }
    }

    // 🔹 Endpoint de debug para verificar usuarios
    @GetMapping("/debug/usuario/{usuarioId}")
    public ResponseEntity<?> debugUsuario(@PathVariable Long usuarioId) {
        try {
            System.out.println("🐛 Debug: Verificando usuario ID: " + usuarioId);
            // Aquí podrías agregar lógica para verificar si el usuario existe
            return ResponseEntity.ok(Map.of(
                "mensaje", "Usuario consultado", 
                "usuarioId", usuarioId,
                "timestamp", System.currentTimeMillis()
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", e.getMessage()));
        }
    }
}