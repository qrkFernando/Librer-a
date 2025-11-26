package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.Inventario;
import com.libreria.LibreriaOnline.Model.InventarioId;
import com.libreria.LibreriaOnline.Repository.InventarioRepository;
import com.libreria.LibreriaOnline.Service.interfaces.InventarioService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class InventarioServiceImpl implements InventarioService {

    private final InventarioRepository inventarioRepository;

    public InventarioServiceImpl(InventarioRepository inventarioRepository) {
        this.inventarioRepository = inventarioRepository;
    }

    @Override
    public List<Inventario> listar() {
        return inventarioRepository.findAll();
    }

    @Override
    public Optional<Inventario> obtenerPorId(InventarioId id) {
        return inventarioRepository.findById(id);
    }

    @Override
    public Inventario guardar(Inventario inventario) {
        return inventarioRepository.save(inventario);
    }

    @Override
    public Inventario actualizar(InventarioId id, Inventario inventario) {
        return inventarioRepository.findById(id)
                .map(i -> {
                    i.setCantidad(inventario.getCantidad());
                    return inventarioRepository.save(i);
                })
                .orElseThrow(() -> new RuntimeException("Inventario no encontrado"));
    }

    @Override
    public void eliminar(InventarioId id) {
        inventarioRepository.deleteById(id);
    }

    @Override
    public List<Inventario> listarPorProducto(Long productoId) {
        return inventarioRepository.findByProductoId(productoId);
    }

    @Override
    public void ajustarStock(Long productoId, Long almacenId, int cantidad) {
        var id = new InventarioId(productoId, almacenId);
        var inventario = inventarioRepository.findById(id)
                .orElse(new Inventario());
        inventario.setId(id);
        inventario.setCantidad(inventario.getCantidad() + cantidad);
        inventarioRepository.save(inventario);
    }
}
