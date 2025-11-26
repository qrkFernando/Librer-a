package com.libreria.LibreriaOnline.Service.impl;

import com.libreria.LibreriaOnline.Model.Transportista;
import com.libreria.LibreriaOnline.Repository.TransportistaRepository;
import com.libreria.LibreriaOnline.Service.interfaces.TransportistaService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TransportistaServiceImpl implements TransportistaService {

    private final TransportistaRepository repo;

    public TransportistaServiceImpl(TransportistaRepository repo) {
        this.repo = repo;
    }

    @Override
    public List<Transportista> listar() {
        return repo.findAll();
    }

    @Override
    public Transportista obtener(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Transportista no encontrado"));
    }

    @Override
    public Optional<Transportista> obtenerPorId(Long id) {
        return repo.findById(id);
    }

    @Override
    public Transportista crear(Transportista t) {
        return repo.save(t);
    }

    @Override
    public Transportista actualizar(Long id, Transportista t) {
        Transportista existente = obtener(id);

        existente.setNombre(t.getNombre());
        existente.setCodigoServicio(t.getCodigoServicio());
        existente.setActivo(t.isActivo());

        return repo.save(existente);
    }

    @Override
    public void eliminar(Long id) {
        repo.deleteById(id);
    }
}
