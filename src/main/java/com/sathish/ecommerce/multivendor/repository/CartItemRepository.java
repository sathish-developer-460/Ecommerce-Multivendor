package com.sathish.ecommerce.multivendor.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sathish.ecommerce.multivendor.modal.Cart;
import com.sathish.ecommerce.multivendor.modal.CartItem;
import com.sathish.ecommerce.multivendor.modal.Product;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    CartItem findByCartAndProductAndSize(Cart cart, Product product, String size);
}