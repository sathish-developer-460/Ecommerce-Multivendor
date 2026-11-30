package com.sathish.ecommerce.multivendor.service;

import com.sathish.ecommerce.multivendor.modal.CartItem;

public interface CartItemService {
    CartItem updateCartItem(Long userId, Long id, CartItem cartItem);

    void removeCartItem(Long userId, Long cartItemId);

    CartItem findCartItemById(Long id);

}
