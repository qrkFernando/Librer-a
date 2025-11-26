package com.libreria.LibreriaOnline.config;

import com.libreria.LibreriaOnline.Model.*;
import com.libreria.LibreriaOnline.Repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Set;

@Component
public class DataSeeder implements CommandLineRunner {

    private final RolRepository rolRepo;
    private final UsuarioRepository usuarioRepo;
    private final ProductoRepository productoRepo;
    private final CategoriaRepository categoriaRepo;
    private final PedidoRepository pedidoRepo;
    private final ItemPedidoRepository itemPedidoRepo;
    private final PagoRepository pagoRepo;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(RolRepository rolRepo, UsuarioRepository usuarioRepo, 
                     ProductoRepository productoRepo, CategoriaRepository categoriaRepo,
                     PedidoRepository pedidoRepo, ItemPedidoRepository itemPedidoRepo,
                     PagoRepository pagoRepo, PasswordEncoder passwordEncoder) {
        this.rolRepo = rolRepo;
        this.usuarioRepo = usuarioRepo;
        this.productoRepo = productoRepo;
        this.categoriaRepo = categoriaRepo;
        this.pedidoRepo = pedidoRepo;
        this.itemPedidoRepo = itemPedidoRepo;
        this.pagoRepo = pagoRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        // 1. Crear roles
        Rol adminRole = rolRepo.findByNombre("ADMIN");
        if (adminRole == null) {
            adminRole = new Rol();
            adminRole.setNombre("ADMIN");
            adminRole = rolRepo.save(adminRole);
            System.out.println("✅ Rol ADMIN creado");
        }

        Rol customerRole = rolRepo.findByNombre("CUSTOMER");
        if (customerRole == null) {
            customerRole = new Rol();
            customerRole.setNombre("CUSTOMER");
            customerRole = rolRepo.save(customerRole);
            System.out.println("✅ Rol CUSTOMER creado");
        }

        // 2. Crear usuario de prueba
        if (usuarioRepo.findByCorreo("usuario@test.com").isEmpty()) {
            Usuario usuario = new Usuario();
            usuario.setNombreUsuario("UsuarioDemo");
            usuario.setCorreo("usuario@test.com");
            usuario.setTelefono("+51999888777");
            usuario.setClaveHash(passwordEncoder.encode("password123"));
            usuario.setHabilitado(true);
            usuario.setRoles(Set.of(customerRole));
            usuario = usuarioRepo.save(usuario);
            System.out.println("✅ Usuario demo creado: " + usuario.getCorreo());
        }

        // 3. Crear categoría
        Categoria categoria = null;
        if (categoriaRepo.count() == 0) {
            categoria = new Categoria();
            categoria.setNombre("Literatura");
            categoria.setSlug("literatura");
            categoria = categoriaRepo.save(categoria);
            System.out.println("✅ Categoría Literatura creada");
        } else {
            categoria = categoriaRepo.findAll().get(0);
        }

        // 4. Crear productos de prueba
        if (productoRepo.count() == 0) {
            Producto producto1 = new Producto();
            producto1.setSku("LIT-001");
            producto1.setTitulo("Cien años de soledad");
            producto1.setAutor("Gabriel García Márquez");
            producto1.setDescripcion("Obra maestra del realismo mágico");
            producto1.setPrecio(BigDecimal.valueOf(45.50));
            producto1.setMoneda("S/");
            producto1.setStock(50);
            producto1.setCategoria(categoria);
            producto1.setActivo(true);
            productoRepo.save(producto1);

            Producto producto2 = new Producto();
            producto2.setSku("LIT-002");
            producto2.setTitulo("El Principito");
            producto2.setAutor("Antoine de Saint-Exupéry");
            producto2.setDescripcion("Un clásico de la literatura universal");
            producto2.setPrecio(BigDecimal.valueOf(22.20));
            producto2.setMoneda("S/");
            producto2.setStock(30);
            producto2.setCategoria(categoria);
            producto2.setActivo(true);
            productoRepo.save(producto2);

            Producto producto3 = new Producto();
            producto3.setSku("LIT-003");
            producto3.setTitulo("Don Quijote de la Mancha");
            producto3.setAutor("Miguel de Cervantes");
            producto3.setDescripcion("La obra cumbre de la literatura española");
            producto3.setPrecio(BigDecimal.valueOf(55.90));
            producto3.setMoneda("S/");
            producto3.setStock(25);
            producto3.setCategoria(categoria);
            producto3.setActivo(true);
            productoRepo.save(producto3);

            System.out.println("✅ Productos de prueba creados");
        }

        // 5. Crear pedido de prueba con items
        Usuario usuario = usuarioRepo.findByCorreo("usuario@test.com").orElse(null);
        if (usuario != null && pedidoRepo.count() == 0) {
            Pedido pedido = new Pedido();
            pedido.setNumeroPedido("PED-DEMO-001");
            pedido.setEstado("PAGADO");
            pedido.setMontoTotal(BigDecimal.valueOf(89.90));
            pedido.setMoneda("S/");
            pedido.setMetodoEnvio("DELIVERY");
            pedido.setUsuario(usuario);
            pedido.setCreadoEn(Instant.now());
            pedido = pedidoRepo.save(pedido);

            // Items del pedido
            Producto prod1 = productoRepo.findById(1L).orElse(null);
            Producto prod2 = productoRepo.findById(2L).orElse(null);

            if (prod1 != null) {
                ItemPedido item1 = new ItemPedido();
                ItemPedidoId itemId1 = new ItemPedidoId(pedido.getId(), prod1.getId());
                item1.setId(itemId1);
                item1.setPedido(pedido);
                item1.setProducto(prod1);
                item1.setCantidad(1);
                item1.setPrecioUnitario(BigDecimal.valueOf(45.50));
                item1.setSubtotal(BigDecimal.valueOf(45.50));
                item1.setMoneda("S/");
                itemPedidoRepo.save(item1);
            }

            if (prod2 != null) {
                ItemPedido item2 = new ItemPedido();
                ItemPedidoId itemId2 = new ItemPedidoId(pedido.getId(), prod2.getId());
                item2.setId(itemId2);
                item2.setPedido(pedido);
                item2.setProducto(prod2);
                item2.setCantidad(2);
                item2.setPrecioUnitario(BigDecimal.valueOf(22.20));
                item2.setSubtotal(BigDecimal.valueOf(44.40));
                item2.setMoneda("S/");
                itemPedidoRepo.save(item2);
            }

            // Pago del pedido
            Pago pago = new Pago();
            pago.setPedido(pedido);
            pago.setProveedor("TARJETA_CREDITO");
            pago.setEstado("APROBADO");
            pago.setMonto(BigDecimal.valueOf(89.90));
            pago.setMoneda("S/");
            pago.setTransaccionId("TX-DEMO-" + System.currentTimeMillis());
            pago.setCreadoEn(Instant.now());
            pagoRepo.save(pago);

            System.out.println("✅ Pedido demo creado: " + pedido.getNumeroPedido());
        }
    }
}
