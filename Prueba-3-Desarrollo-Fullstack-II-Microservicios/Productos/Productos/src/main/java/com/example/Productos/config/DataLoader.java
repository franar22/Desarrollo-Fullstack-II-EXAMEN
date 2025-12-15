package com.example.Productos.config;

import com.example.Productos.model.ProductosModel;
import com.example.Productos.repository.ProductosRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataLoader implements CommandLineRunner {

    private final ProductosRepository productosRepository;

    @Override
    public void run(String... args) throws Exception {
        if (productosRepository.count() == 0) {
            log.info("Cargando datos iniciales de productos deportivos...");
            
            List<ProductosModel> productos = Arrays.asList(
                // Zapatillas
                ProductosModel.builder()
                    .title("Zapatillas Nike Air Max 270")
                    .price(129.99)
                    .description("Zapatillas deportivas con tecnología Air Max para máxima comodidad y amortiguación")
                    .category("calzado")
                    .image("https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500")
                    .stock(50)
                    .rating(new ProductosModel.Rating(4.8, 120))
                    .build(),

                ProductosModel.builder()
                    .title("Zapatillas Adidas Ultraboost 22")
                    .price(159.99)
                    .description("Zapatillas running con tecnología Boost para máxima energía y confort")
                    .category("calzado")
                    .image("https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500")
                    .stock(35)
                    .rating(new ProductosModel.Rating(4.7, 95))
                    .build(),

                // Ropa
                ProductosModel.builder()
                    .title("Camiseta Nike Dri-FIT Training")
                    .price(34.99)
                    .description("Camiseta de entrenamiento con tecnología Dri-FIT para mantenerte seco")
                    .category("ropa")
                    .image("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500")
                    .stock(80)
                    .rating(new ProductosModel.Rating(4.5, 67))
                    .build(),

                ProductosModel.builder()
                    .title("Shorts Under Armour Playoff")
                    .price(45.99)
                    .description("Shorts deportivos con tecnología HeatGear para máximo rendimiento")
                    .category("ropa")
                    .image("https://underarmourcl.vtexassets.com/arquivos/ids/737616/1360764-410_NV0_1.jpg?v=638461062340200000")
                    .stock(60)
                    .rating(new ProductosModel.Rating(4.6, 89))
                    .build(),

                ProductosModel.builder()
                    .title("Sudadera con Capucha Puma Team")
                    .price(69.99)
                    .description("Sudadera deportiva ideal para entrenamientos y uso casual")
                    .category("ropa")
                    .image("https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500")
                    .stock(40)
                    .rating(new ProductosModel.Rating(4.4, 45))
                    .build(),

           
                ProductosModel.builder()
                    .title("Balón Adidas Champions League")
                    .price(89.99)
                    .description("Balón oficial de la UEFA Champions League, diseño profesional")
                    .category("accesorios")
                    .image("https://contents.mediadecathlon.com/p2752700/k$4833c9195f40ca25683cfd3d68c9bcec/sq/balon-uefa-champions-league-adidas-2025-talla-5.jpg?format=auto&f=800x0")
                    .stock(25)
                    .rating(new ProductosModel.Rating(4.9, 156))
                    .build(),

                ProductosModel.builder()
                    .title("Guantes de Portero Reusch Attrakt")
                    .price(79.99)
                    .description("Guantes profesionales con agarre superior y protección de dedos")
                    .category("accesorios")
                    .image("https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500")
                    .stock(20)
                    .rating(new ProductosModel.Rating(4.7, 78))
                    .build(),

                ProductosModel.builder()
                    .title("Mochila Nike Brasilia")
                    .price(54.99)
                    .description("Mochila deportiva resistente con múltiples compartimentos")
                    .category("accesorios")
                    .image("https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500")
                    .stock(30)
                    .rating(new ProductosModel.Rating(4.3, 112))
                    .build(),

                ProductosModel.builder()
                    .title("Botines Adidas Predator Elite")
                    .price(199.99)
                    .description("Botines de fútbol profesionales con control superior del balón")
                    .category("calzado")
                    .image("https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500")
                    .stock(15)
                    .rating(new ProductosModel.Rating(4.9, 203))
                    .build(),

                ProductosModel.builder()
                    .title("Raqueta Wilson Pro Staff")
                    .price(229.99)
                    .description("Raqueta de tenis profesional para jugadores avanzados")
                    .category("accesorios")
                    .image("https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=500")
                    .stock(12)
                    .rating(new ProductosModel.Rating(4.8, 67))
                    .build()
            );

            productosRepository.saveAll(productos);
            log.info("✅ {} productos deportivos cargados exitosamente", productos.size());
        } else {
            log.info("✅ Ya existen productos en la base de datos. Total: {}", productosRepository.count());
        }
    }
}