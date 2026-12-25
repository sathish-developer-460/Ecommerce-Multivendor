package com.sathish.ecommerce.multivendor.service.impl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.ArrayList;

import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Join;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

import com.sathish.ecommerce.multivendor.exceptions.ProductException;
import com.sathish.ecommerce.multivendor.modal.Category;
import com.sathish.ecommerce.multivendor.modal.Product;
import com.sathish.ecommerce.multivendor.modal.Seller;
import com.sathish.ecommerce.multivendor.repository.CategoryRepository;
import com.sathish.ecommerce.multivendor.repository.ProductRepository;
import com.sathish.ecommerce.multivendor.request.CreateProductRequest;
import com.sathish.ecommerce.multivendor.request.UpdateProductRequest;
import com.sathish.ecommerce.multivendor.service.ProductService;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {
    private final ProductRepository productRepository;

    private final CategoryRepository categoryRepository;

    @Override
    public Product CreateProduct(CreateProductRequest request, Seller seller) {
        Category category1 = categoryRepository.findByCategoryId(request.getCategory());
        if (category1 == null) {
            Category category = new Category();
            category.setCategoryId(request.getCategory());
            category.setLevel(1);
            category1 = categoryRepository.save(category);
        }
        Category category2 = categoryRepository.findByCategoryId(request.getCategory2());
        if (category2 == null) {
            Category category = new Category();
            category.setCategoryId(request.getCategory2());
            category.setLevel(2);
            category.setParentCategory(category1);
            category2 = categoryRepository.save(category);
        }
        Category category3 = categoryRepository.findByCategoryId(request.getCategory3());
        if (category3 == null) {
            Category category = new Category();
            category.setCategoryId(request.getCategory3());
            category.setLevel(3);
            category.setParentCategory(category2);
            category3 = categoryRepository.save(category);
        }
        int discountPercentage = calculateDiscountPercentage(request.getMrpPrice(), request.getSellingPrice());
        Product product = new Product();
        product.setSeller(seller);
        product.setCategory(category3);
        product.setDescription(request.getDescription());
        product.setQuantity(request.getQuantity());
        product.setCreatedAt(LocalDateTime.now());
        product.setTitle(request.getTitle());
        product.setColor(request.getColor());
        product.setSellingPrice(request.getSellingPrice());
        product.setImages(request.getImages());
        product.setMrpPrice(request.getMrpPrice());
        product.setSizes(request.getSizes());
        product.setDiscountPercent(discountPercentage);
        return productRepository.save(product);
    }

    private int calculateDiscountPercentage(int mrpPrice, int sellingPrice) {
        if (mrpPrice <= 0) {
            throw new IllegalArgumentException("MRP price must be greater than 0");
        }
        double discount = mrpPrice - sellingPrice;
        // convert this discount into percentage
        double discountPercentage = (discount / mrpPrice) * 100;
        return (int) discountPercentage;
    }

    @Override
    public void deleteProduct(Long productId) throws ProductException {
        Product product = findProductById(productId);
        productRepository.delete(product);
    }

    // Copies ONLY the editable fields onto the existing product.
    // seller, category, createdAt and reviews are never taken from the request
    // body.
    @Override
    public Product updateProduct(Long productId, UpdateProductRequest request) throws ProductException {
        Product existing = findProductById(productId);

        if (request.getTitle() != null)
            existing.setTitle(request.getTitle());
        if (request.getDescription() != null)
            existing.setDescription(request.getDescription());
        if (request.getColor() != null)
            existing.setColor(request.getColor());
        if (request.getSizes() != null)
            existing.setSizes(request.getSizes());
        if (request.getImages() != null) {
            existing.getImages().clear();
            existing.getImages().addAll(request.getImages());
        }
        if (request.getQuantity() != null) {
            existing.setQuantity(Math.max(request.getQuantity(), 0));
        }

        int mrp = request.getMrpPrice() != null ? request.getMrpPrice() : existing.getMrpPrice();
        int selling = request.getSellingPrice() != null ? request.getSellingPrice() : existing.getSellingPrice();
        existing.setMrpPrice(mrp);
        existing.setSellingPrice(selling);
        existing.setDiscountPercent(calculateDiscountPercentage(mrp, selling));

        return productRepository.save(existing);
    }

    @Override
    public Product findProductById(Long productId) throws ProductException {
        return productRepository.findById(productId)
                .orElseThrow(() -> new ProductException("product not found with id " + productId));
    }

    @Override
    public List<Product> searchProducts() {
        return productRepository.findAll();
    }

    @Override
    public Page<Product> getAllProducts(
            String category,
            String brand,
            String colors,
            String sizes,
            Integer minPrice,
            Integer maxPrice,
            Integer minDiscount,
            String sort,
            String stock,
            Integer pageNumber) {

        Specification<Product> spec = (root, query, criteriaBuilder) -> {

            List<Predicate> predicates = new ArrayList<>();

            if (category != null && !category.isBlank()) {
                Join<Product, Category> categoryJoin = root.join("category");
                predicates.add(
                        criteriaBuilder.equal(
                                categoryJoin.get("categoryId"), category));
            }

            // Product currently has no brand property.
            // Add brand filtering only after implementing the field.

            if (colors != null && !colors.isBlank()) {
                predicates.add(
                        criteriaBuilder.equal(root.get("color"), colors));
            }

            if (sizes != null && !sizes.isBlank()) {
                predicates.add(
                        criteriaBuilder.equal(root.get("sizes"), sizes));
            }

            if (minPrice != null) {
                predicates.add(
                        criteriaBuilder.greaterThanOrEqualTo(
                                root.get("sellingPrice"), minPrice));
            }

            if (maxPrice != null) {
                predicates.add(
                        criteriaBuilder.lessThanOrEqualTo(
                                root.get("sellingPrice"), maxPrice));
            }

            if (minDiscount != null) {
                predicates.add(
                        criteriaBuilder.greaterThanOrEqualTo(
                                root.get("discountPercent"), minDiscount));
            }

            return criteriaBuilder.and(
                    predicates.toArray(new Predicate[0]));
        };

        Pageable pageable;

        int currentPage = pageNumber != null && pageNumber >= 0
                ? pageNumber
                : 0;

        if ("price_low".equals(sort)) {
            pageable = PageRequest.of(
                    currentPage, 10, Sort.by("sellingPrice").ascending());
        } else if ("price_high".equals(sort)) {
            pageable = PageRequest.of(
                    currentPage, 10, Sort.by("sellingPrice").descending());
        } else {
            pageable = PageRequest.of(
                    currentPage, 10, Sort.unsorted());
        }

        return productRepository.findAll(spec, pageable);
    }

    @Override
    public List<Product> getProductBySellerId(Long sellerId) {
        return productRepository.findBySellerId(sellerId);
    }
}