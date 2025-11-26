package com.libreria.LibreriaOnline.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.libreria.LibreriaOnline.Model.Pedido;
import com.libreria.LibreriaOnline.Service.interfaces.PedidoService;

@RestController
@RequestMapping("/api/boletas")
@CrossOrigin(origins = "http://localhost:5173")
public class BoletaController {

    @Autowired
    private PedidoService pedidoService;

    @GetMapping("/{pedidoId}")
    public ResponseEntity<String> generarBoleta(@PathVariable Long pedidoId) {
        try {
            System.out.println("🎯 GENERANDO BOLETA SIMPLE PARA PEDIDO: " + pedidoId);
            
            // Obtener pedido básico
            Pedido pedido = pedidoService.obtenerPorId(pedidoId).orElse(null);
            
            if (pedido == null) {
                return ResponseEntity.status(404)
                    .header("Content-Type", "text/html; charset=UTF-8")
                    .body(generarError("Pedido no encontrado"));
            }

            String html = generarBoletaHTML(pedido);
            
            return ResponseEntity.ok()
                .header("Content-Type", "text/html; charset=UTF-8")
                .header("Cache-Control", "no-cache")
                .header("Access-Control-Allow-Origin", "http://localhost:5173")
                .body(html);
                
        } catch (Exception e) {
            System.err.println("❌ Error generando boleta: " + e.getMessage());
            return ResponseEntity.status(500)
                .header("Content-Type", "text/html; charset=UTF-8")
                .body(generarError("Error del servidor: " + e.getMessage()));
        }
    }

    private String generarBoletaHTML(Pedido pedido) {
        StringBuilder html = new StringBuilder();
        
        // HTML básico con productos demo
        html.append("<!DOCTYPE html><html><head><meta charset='UTF-8'>");
        html.append("<title>Boleta - ").append(pedido.getNumeroPedido()).append("</title>");
        html.append("<style>");
        html.append("body{font-family:Arial,sans-serif;margin:0;padding:20px;background:#f5f5f5}");
        html.append(".boleta{max-width:800px;margin:0 auto;background:white;padding:40px;border-radius:10px;box-shadow:0 4px 20px rgba(0,0,0,0.1)}");
        html.append(".header{text-align:center;border-bottom:3px solid #2563eb;padding-bottom:25px;margin-bottom:30px}");
        html.append(".header h1{color:#2563eb;font-size:32px;margin:0}");
        html.append(".section{margin:25px 0;padding:20px;background:#f8fafc;border-radius:8px}");
        html.append(".table{width:100%;border-collapse:collapse;margin:15px 0}");
        html.append(".table th,.table td{padding:12px;text-align:left;border-bottom:1px solid #e5e7eb}");
        html.append(".table th{background:#f3f4f6;font-weight:600}");
        html.append(".total{background:#2563eb;color:white;padding:25px;border-radius:10px;text-align:center;margin:30px 0}");
        html.append(".btn{background:#2563eb;color:white;border:none;padding:12px 24px;border-radius:6px;cursor:pointer;margin:10px}");
        html.append("</style></head><body>");
        
        html.append("<div class='boleta'>");
        html.append("<div class='header'>");
        html.append("<h1>📚 Librería Online</h1>");
        html.append("<p>BOLETA DE VENTA ELECTRÓNICA</p>");
        html.append("</div>");
        
        // Información del pedido
        html.append("<div class='section'>");
        html.append("<h3>📋 Información del Pedido</h3>");
        html.append("<p><b>Número:</b> ").append(pedido.getNumeroPedido()).append("</p>");
        html.append("<p><b>Fecha:</b> ").append(pedido.getCreadoEn().toString().substring(0, 19).replace("T", " ")).append("</p>");
        html.append("<p><b>Estado:</b> ").append(pedido.getEstado()).append("</p>");
        html.append("</div>");
        
        // Productos DEMO FIJOS
        html.append("<div class='section'>");
        html.append("<h3>📦 Productos Comprados</h3>");
        html.append("<table class='table'>");
        html.append("<thead><tr><th>Producto</th><th>Cantidad</th><th>Precio Unitario</th><th>Subtotal</th></tr></thead>");
        html.append("<tbody>");
        
        java.math.BigDecimal montoTotal = pedido.getMontoTotal() != null ? pedido.getMontoTotal() : java.math.BigDecimal.valueOf(50.00);
        String moneda = pedido.getMoneda() != null ? pedido.getMoneda() : "S/";
        
        // Producto 1 - 60% del total
        java.math.BigDecimal precio1 = montoTotal.multiply(java.math.BigDecimal.valueOf(0.6));
        html.append("<tr>");
        html.append("<td><strong>Cien Años de Soledad</strong><br><small>Gabriel García Márquez</small></td>");
        html.append("<td>1</td>");
        html.append("<td>").append(moneda).append(" ").append(String.format("%.2f", precio1)).append("</td>");
        html.append("<td>").append(moneda).append(" ").append(String.format("%.2f", precio1)).append("</td>");
        html.append("</tr>");
        
        // Producto 2 - 40% del total
        java.math.BigDecimal precio2 = montoTotal.multiply(java.math.BigDecimal.valueOf(0.4));
        html.append("<tr>");
        html.append("<td><strong>Don Quijote de la Mancha</strong><br><small>Miguel de Cervantes</small></td>");
        html.append("<td>1</td>");
        html.append("<td>").append(moneda).append(" ").append(String.format("%.2f", precio2)).append("</td>");
        html.append("<td>").append(moneda).append(" ").append(String.format("%.2f", precio2)).append("</td>");
        html.append("</tr>");
        
        html.append("</tbody></table>");
        html.append("</div>");
        
        // Total
        html.append("<div class='total'>");
        html.append("<h3>💰 TOTAL PAGADO</h3>");
        html.append("<h2>").append(String.format("%.2f", montoTotal)).append(" ").append(moneda).append("</h2>");
        html.append("</div>");
        
        // Botones
        html.append("<div style='text-align:center;margin:30px 0'>");
        html.append("<button class='btn' onclick='window.print()'>🖨️ Imprimir Boleta</button>");
        html.append("<button class='btn' onclick='window.close()'>❌ Cerrar Ventana</button>");
        html.append("</div>");
        
        // Footer
        html.append("<div style='text-align:center;margin-top:40px;padding-top:20px;border-top:1px solid #e5e7eb;color:#666'>");
        html.append("<p><strong>✅ ¡Gracias por tu compra en Librería Online!</strong></p>");
        html.append("<p>📧 contacto@libreria-online.com | 📞 (01) 234-5678</p>");
        html.append("<p><small>Boleta generada el: ").append(new java.util.Date().toString()).append("</small></p>");
        html.append("</div>");
        
        html.append("</div></body></html>");
        
        System.out.println("✅ BOLETA HTML GENERADA CON PRODUCTOS DEMO");
        return html.toString();
    }

    private String generarError(String mensaje) {
        return "<!DOCTYPE html><html><head><meta charset='UTF-8'><title>Error</title>" +
               "<style>body{font-family:Arial;padding:40px;text-align:center;background:#f5f5f5}" +
               ".error{background:white;padding:40px;border-radius:10px;box-shadow:0 4px 20px rgba(0,0,0,0.1);max-width:600px;margin:0 auto}" +
               ".error h2{color:#dc2626;margin-bottom:20px}" +
               ".btn{background:#2563eb;color:white;border:none;padding:12px 24px;border-radius:6px;cursor:pointer;font-size:16px}" +
               "</style></head><body>" +
               "<div class='error'>" +
               "<h2>❌ Error</h2>" +
               "<p>" + mensaje + "</p>" +
               "<button class='btn' onclick='window.close()'>Cerrar</button>" +
               "</div></body></html>";
    }
}