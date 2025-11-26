package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.libreria.LibreriaOnline.Model.ItemPedido;
import com.libreria.LibreriaOnline.Model.ItemPedidoId;

import java.util.List;

public interface ItemPedidoRepository extends JpaRepository<ItemPedido, ItemPedidoId> {
    List<ItemPedido> findByIdPedidoId(Long pedidoId);
}
