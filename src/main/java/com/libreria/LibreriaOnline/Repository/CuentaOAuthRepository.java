package com.libreria.LibreriaOnline.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.libreria.LibreriaOnline.Model.CuentaOAuth;

import java.util.Optional;

public interface CuentaOAuthRepository extends JpaRepository<CuentaOAuth, Long> {
    Optional<CuentaOAuth> findByProveedorAndProveedorUsuarioId(String proveedor, String proveedorUsuarioId);
}
