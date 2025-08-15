package com.example.shop.service;

import com.example.shop.dto.PageDto;
import com.example.shop.dto.ProductDetailDto;
import com.example.shop.dto.ProductListItemDto;
import com.example.shop.dto.ProductRequest;
import com.example.shop.entity.Image;
import com.example.shop.entity.Product;
import com.example.shop.repository.ImageRepository;
import com.example.shop.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ImageRepository imageRepository;

    @Autowired
    private StorageService storageService;

    public PageDto<ProductListItemDto> getProducts(Optional<String> type, Optional<String> sort, 
                                                   Optional<String> search, int limit, int offset) {
        
        Sort sortObj = createSort(sort.orElse("created_at:desc"));
        Pageable pageable = PageRequest.of(offset / limit, limit, sortObj);
        
        Page<Product> productPage;
        
        if (search.isPresent() && !search.get().trim().isEmpty()) {
            if (type.isPresent()) {
                productPage = productRepository.findByTypeAndNameContainingIgnoreCase(
                    type.get(), search.get().trim(), pageable);
            } else {
                productPage = productRepository.findByNameContainingIgnoreCase(
                    search.get().trim(), pageable);
            }
        } else if (type.isPresent()) {
            productPage = productRepository.findByType(type.get(), pageable);
        } else {
            productPage = productRepository.findAll(pageable);
        }

        List<ProductListItemDto> items = productPage.getContent().stream()
                .map(this::convertToListItemDto)
                .collect(Collectors.toList());

        return new PageDto<>(items, productPage.getTotalElements(), limit, offset);
    }

    public ProductDetailDto getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        return convertToDetailDto(product);
    }

    public ProductDetailDto createProduct(ProductRequest request) {
        Product product = new Product(request.getName(), request.getDescription(), 
                                    request.getPrice(), request.getType());
        product = productRepository.save(product);

        // Add images if provided
        if (request.getImages() != null && !request.getImages().isEmpty()) {
            addImagesToProduct(product, request.getImages());
        }

        return convertToDetailDto(product);
    }

    public ProductDetailDto updateProduct(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setType(request.getType());

        // Update images if provided
        if (request.getImages() != null) {
            // Delete old images
            List<Image> oldImages = product.getImages();
            for (Image oldImage : oldImages) {
                storageService.deleteFile(oldImage.getImageUrl());
            }
            product.getImages().clear();

            // Add new images
            if (!request.getImages().isEmpty()) {
                addImagesToProduct(product, request.getImages());
            }
        }

        product = productRepository.save(product);
        return convertToDetailDto(product);
    }

    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));

        // Delete images from storage
        for (Image image : product.getImages()) {
            storageService.deleteFile(image.getImageUrl());
        }

        productRepository.delete(product);
    }

    public List<String> uploadImages(Long productId, List<MultipartFile> files) throws IOException {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + productId));

        List<String> urls = storageService.uploadFiles(files, productId);
        
        // Add images to product
        addImagesToProduct(product, urls);
        
        return urls;
    }

    private void addImagesToProduct(Product product, List<String> imageUrls) {
        for (int i = 0; i < imageUrls.size(); i++) {
            Image image = new Image(imageUrls.get(i), i, product);
            product.addImage(image);
        }
        productRepository.save(product);
    }

    private Sort createSort(String sortParam) {
        String[] parts = sortParam.split(":");
        String field = parts[0];
        String direction = parts.length > 1 ? parts[1] : "asc";

        Sort.Direction sortDirection = "desc".equalsIgnoreCase(direction) 
                ? Sort.Direction.DESC : Sort.Direction.ASC;

        return Sort.by(sortDirection, field);
    }

    private ProductListItemDto convertToListItemDto(Product product) {
        return new ProductListItemDto(
                product.getId(),
                product.getName(),
                product.getPrice(),
                product.getType(),
                product.getThumbnail(),
                product.getCreatedAt()
        );
    }

    private ProductDetailDto convertToDetailDto(Product product) {
        List<String> imageUrls = product.getImages().stream()
                .map(Image::getImageUrl)
                .collect(Collectors.toList());

        return new ProductDetailDto(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getType(),
                imageUrls,
                product.getCreatedAt(),
                product.getUpdatedAt()
        );
    }
}
