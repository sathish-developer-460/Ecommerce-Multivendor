package com.sathish.ecommerce.multivendor.service;

import com.sathish.ecommerce.multivendor.modal.CartItem;
import com.sathish.ecommerce.multivendor.modal.Product;
import com.sathish.ecommerce.multivendor.modal.User;
import com.sathish.ecommerce.multivendor.modal.Cart;

public interface CartService {
    public CartItem addCartItem(
            User user,
            Product product,
            String size,
            int quantity);

    public Cart findUserCart(User user);

}
