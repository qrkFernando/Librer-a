package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.Producto;
import com.libreria.LibreriaOnline.Repository.ProductoRepository;
import com.libreria.LibreriaOnline.Service.interfaces.ProductoService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductoServiceImpl implements ProductoService {

    private final ProductoRepository productoRepository;

    public ProductoServiceImpl(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    @Override
    public List<Producto> listar() {
        return productoRepository.findAll();
    }

    @Override
    public Optional<Producto> obtenerPorId(Long id) {
        return productoRepository.findById(id);
    }

    @Override
    public Producto guardar(Producto producto) {
        return productoRepository.save(producto);
    }

    @Override
    public Producto actualizar(Long id, Producto producto) {
        return productoRepository.findById(id)
            .map(p -> {
                p.setTitulo(producto.getTitulo());
                p.setAutor(producto.getAutor());
                p.setDescripcion(producto.getDescripcion());
                p.setPrecio(producto.getPrecio());
                p.setMoneda(producto.getMoneda());
                p.setStock(producto.getStock());
                p.setActivo(producto.isActivo());
                return productoRepository.save(p);
            })
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    @Override
    public void eliminar(Long id) {
        productoRepository.deleteById(id);
    }

    @Override
    public List<Producto> listarActivos() {
        return productoRepository.findByActivoTrue();
    }

    @Override
    public List<Producto> listarPorCategoria(Long categoriaId) {
        return productoRepository.findByCategoriaId(categoriaId);
    }

    @Override
    public Producto buscarPorSku(String sku) {
        return productoRepository.findBySku(sku);
    }
}
