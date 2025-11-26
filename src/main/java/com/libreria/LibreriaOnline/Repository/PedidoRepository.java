package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.libreria.LibreriaOnline.Model.Pedido;

import java.util.List;
import java.util.Optional;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    Optional<Pedido> findByNumeroPedido(String numeroPedido);
    
    List<Pedido> findByUsuario_IdOrderByCreadoEnDesc(Long usuarioId);
    
    @Query(value = "SELECT * FROM pedidos p WHERE p.usuario_id = :usuarioId ORDER BY p.creado_en DESC", nativeQuery = true)
    List<Pedido> findByUsuarioIdNative(@Param("usuarioId") Long usuarioId);
}
