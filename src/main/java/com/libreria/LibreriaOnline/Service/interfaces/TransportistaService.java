package com.libreria.LibreriaOnline.Service.interfaces;

import com.libreria.LibreriaOnline.Model.Transportista;

import java.util.List;

import java.util.Optional;

public interface TransportistaService {
    List<Transportista> listar();
    Transportista obtener(Long id);
    Optional<Transportista> obtenerPorId(Long id);
    Transportista crear(Transportista t);
    Transportista actualizar(Long id, Transportista t);
    void eliminar(Long id);
}
