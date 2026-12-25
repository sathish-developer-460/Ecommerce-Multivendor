package com.sathish.ecommerce.multivendor.controller;

import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sathish.ecommerce.multivendor.exceptions.ProductException;
import com.sathish.ecommerce.multivendor.modal.Product;
import com.sathish.ecommerce.multivendor.modal.Seller;
import com.sathish.ecommerce.multivendor.request.CreateProductRequest;
import com.sathish.ecommerce.multivendor.request.UpdateProductRequest;
import com.sathish.ecommerce.multivendor.response.ApiResponse;
import com.sathish.ecommerce.multivendor.service.ProductService;
import com.sathish.ecommerce.multivendor.service.SellerService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/sellers/products")
public class SellerProductController {
    private final ProductService productService;
    private final SellerService sellerService;

    @GetMapping()
    public ResponseEntity<List<Product>> getProductBySellerId(
            @RequestHeader("Authorization") String jwt) throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);
        List<Product> products = productService.getProductBySellerId(seller.getId());
        return new ResponseEntity<>(products, HttpStatus.OK);
    }

    @PostMapping()
    public ResponseEntity<Product> createProduct(
            @RequestBody CreateProductRequest request,
            @RequestHeader("Authorization") String jwt)
            throws Exception {
        Seller seller = sellerService.getSellerProfile(jwt);
        Product product = productService.CreateProduct(request, seller);
        return new ResponseEntity<>(product, HttpStatus.CREATED);
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<ApiResponse> deleteProduct(
            @PathVariable Long productId,
            @RequestHeader("Authorization") String jwt) throws Exception {

        Seller seller = sellerService.getSellerProfile(jwt);

        Product existing;
        try {
            existing = productService.findProductById(productId);
        } catch (ProductException e) {
            return reply(HttpStatus.NOT_FOUND, "Product not found");
        }

        if (!isOwner(existing, seller)) {
            return reply(HttpStatus.FORBIDDEN, "You can only delete your own products");
        }

        try {
            productService.deleteProduct(productId);
        } catch (DataIntegrityViolationException e) {
            // product is referenced by carts, orders or wishlists
            return reply(HttpStatus.CONFLICT,
                    "This product is used in carts or orders and cannot be deleted");
        }
        return reply(HttpStatus.OK, "Product deleted");
    }

    @PutMapping("/{productId}")
    public ResponseEntity<?> updateProduct(
            @PathVariable Long productId,
            @RequestBody UpdateProductRequest request,
            @RequestHeader("Authorization") String jwt) throws Exception {

        Seller seller = sellerService.getSellerProfile(jwt);

        Product existing;
        try {
            existing = productService.findProductById(productId);
        } catch (ProductException e) {
            return reply(HttpStatus.NOT_FOUND, "Product not found");
        }

        if (!isOwner(existing, seller)) {
            return reply(HttpStatus.FORBIDDEN, "You can only edit your own products");
        }

        Product updated = productService.updateProduct(productId, request);
        return new ResponseEntity<>(updated, HttpStatus.OK);
    }

    private boolean isOwner(Product product, Seller seller) {
        return product.getSeller() != null
                && product.getSeller().getId().equals(seller.getId());
    }

    private ResponseEntity<ApiResponse> reply(HttpStatus status, String message) {
        ApiResponse res = new ApiResponse();
        res.setMessage(message);
        return new ResponseEntity<>(res, status);
    }
}