package com.example.shop.repository;

import com.example.shop.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    
    // Find products by type with pagination
    Page<Product> findByType(String type, Pageable pageable);
    
    // Find products by type (without pagination)
    List<Product> findByType(String type);
    
    // Search products by name (case insensitive)
    @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :name, '%'))")
    Page<Product> findByNameContainingIgnoreCase(@Param("name") String name, Pageable pageable);
    
    // Find products by type and name search
    @Query("SELECT p FROM Product p WHERE p.type = :type AND LOWER(p.name) LIKE LOWER(CONCAT('%', :name, '%'))")
    Page<Product> findByTypeAndNameContainingIgnoreCase(@Param("type") String type, @Param("name") String name, Pageable pageable);
    
    // Count products by type
    long countByType(String type);
}
