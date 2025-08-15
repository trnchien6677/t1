package com.example.shop.repository;

import com.example.shop.entity.Image;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ImageRepository extends JpaRepository<Image, Long> {
    
    // Find images by product ID ordered by position
    List<Image> findByProductIdOrderByPositionAsc(Long productId);
    
    // Delete all images for a product
    @Modifying
    @Query("DELETE FROM Image i WHERE i.product.id = :productId")
    void deleteByProductId(@Param("productId") Long productId);
    
    // Count images for a product
    long countByProductId(Long productId);
}
