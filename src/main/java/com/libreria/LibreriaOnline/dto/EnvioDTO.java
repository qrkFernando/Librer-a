package com.libreria.LibreriaOnline.dto;

import lombok.Data;
import java.time.Instant;

@Data
public class EnvioDTO {
    private Long id;
    private String numeroSeguimiento;
    private String estado;
    private Instant enviadoEn;
    private Instant entregadoEn;
    private String transportistaNombre;
}
