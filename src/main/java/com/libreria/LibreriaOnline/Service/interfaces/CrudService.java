package com.libreria.LibreriaOnline.Service.interfaces;

import java.util.List;
import java.util.Optional;

public interface CrudService<T, ID> {
    List<T> listar();
    Optional<T> obtenerPorId(ID id);
    T guardar(T entidad);
    T actualizar(ID id, T entidad);
    void eliminar(ID id);
}
