package com.sathish.ecommerce.multivendor.repository;

import com.sathish.ecommerce.multivendor.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

}
