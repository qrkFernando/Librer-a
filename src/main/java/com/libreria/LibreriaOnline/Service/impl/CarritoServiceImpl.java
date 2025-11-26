package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.*;
import com.libreria.LibreriaOnline.Repository.CarritoRepository;
import com.libreria.LibreriaOnline.Repository.ItemCarritoRepository;
import com.libreria.LibreriaOnline.Repository.ProductoRepository;
import com.libreria.LibreriaOnline.Service.interfaces.CarritoService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@Transactional
public class CarritoServiceImpl implements CarritoService {

    private final CarritoRepository carritoRepository;
    private final ItemCarritoRepository itemCarritoRepository;
    private final ProductoRepository productoRepository;

    public CarritoServiceImpl(CarritoRepository carritoRepository,
                              ItemCarritoRepository itemCarritoRepository,
                              ProductoRepository productoRepository) {
        this.carritoRepository = carritoRepository;
        this.itemCarritoRepository = itemCarritoRepository;
        this.productoRepository = productoRepository;
    }

    @Override
    public List<Carrito> listar() {
        return carritoRepository.findAll();
    }

    @Override
    public Optional<Carrito> obtenerPorId(Long id) {
        return carritoRepository.findById(id);
    }

    @Override
    public Carrito guardar(Carrito carrito) {
        return carritoRepository.save(carrito);
    }

    @Override
    public Carrito actualizar(Long id, Carrito carrito) {
        return carritoRepository.findById(id)
                .map(c -> {
                    c.setEstado(carrito.getEstado());
                    return carritoRepository.save(c);
                })
                .orElseThrow(() -> new RuntimeException("Carrito no encontrado"));
    }

    @Override
    public void eliminar(Long id) {
        carritoRepository.deleteById(id);
    }

    @Override
    public Optional<Carrito> obtenerCarritoAbiertoPorUsuario(Long usuarioId) {
        return carritoRepository.findByUsuarioIdAndEstado(usuarioId, "ABIERTO");
    }

    @Override
    public List<ItemCarrito> obtenerItems(Long carritoId) {
        return itemCarritoRepository.findByCarritoId(carritoId);
    }

    @Override
@Transactional
public ItemCarrito agregarProducto(Long carritoId, Long productoId, int cantidad) {
    // Buscar carrito por ID
    var carrito = carritoRepository.findById(carritoId)
            .orElseThrow(() -> new RuntimeException("Carrito no encontrado"));

    var producto = productoRepository.findById(productoId)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

    if (producto.getStock() < cantidad) {
        throw new RuntimeException("Stock insuficiente para " + producto.getTitulo());
    }

    var id = new ItemCarritoId(carrito.getId(), productoId);
    var item = itemCarritoRepository.findById(id)
            .orElseGet(() -> {
                ItemCarrito nuevo = new ItemCarrito();
                nuevo.setId(id);
                nuevo.setCarrito(carrito);
                nuevo.setProducto(producto);
                nuevo.setCantidad(0);
                return nuevo;
            });

    item.setCantidad(item.getCantidad() + cantidad);
    item.setPrecioUnitario(producto.getPrecio());
    item.setMoneda(producto.getMoneda());

    return itemCarritoRepository.save(item);
}


    // 🔹 Faltaban estos dos métodos:

    @Override
    public void eliminarProducto(Long carritoId, Long productoId) {
        var id = new ItemCarritoId(carritoId, productoId);
        if (!itemCarritoRepository.existsById(id)) {
            throw new RuntimeException("El producto no está en el carrito");
        }
        itemCarritoRepository.deleteById(id);
    }

    @Override
    public void vaciarCarrito(Long carritoId) {
        if (!carritoRepository.existsById(carritoId)) {
            throw new RuntimeException("Carrito no encontrado");
        }
        itemCarritoRepository.deleteByCarritoId(carritoId);
    }
}
