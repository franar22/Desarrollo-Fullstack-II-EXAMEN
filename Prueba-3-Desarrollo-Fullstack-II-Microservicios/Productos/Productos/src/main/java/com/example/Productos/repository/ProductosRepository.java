
package com.example.Productos.repository;

import com.example.Productos.model.ProductosModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductosRepository extends JpaRepository<ProductosModel, Long> {
    
    List<ProductosModel> findByCategory(String category);
    
    @Query("SELECT p FROM ProductosModel p WHERE LOWER(p.title) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<ProductosModel> searchByTitle(@Param("query") String query);
    
    List<ProductosModel> findByTitleContainingIgnoreCase(String title);
}
