package com.libreria.LibreriaOnline.Service.interfaces;


import java.util.List;
import com.libreria.LibreriaOnline.Model.Producto;

public interface ProductoService extends CrudService<Producto, Long> {
    List<Producto> listarActivos();
    List<Producto> listarPorCategoria(Long categoriaId);
    Producto buscarPorSku(String sku);
}
