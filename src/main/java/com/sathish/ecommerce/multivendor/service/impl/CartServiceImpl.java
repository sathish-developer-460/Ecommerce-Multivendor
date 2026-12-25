package com.sathish.ecommerce.multivendor.service.impl;

import org.springframework.stereotype.Service;

import com.sathish.ecommerce.multivendor.modal.Cart;
import com.sathish.ecommerce.multivendor.modal.CartItem;
import com.sathish.ecommerce.multivendor.modal.Product;
import com.sathish.ecommerce.multivendor.modal.User;
import com.sathish.ecommerce.multivendor.repository.CartItemRepository;
import com.sathish.ecommerce.multivendor.repository.CartRepository;
import com.sathish.ecommerce.multivendor.service.CartService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;

    @Override
    public CartItem addCartItem(User user, Product product, String size, int quantity) {
        Cart cart = findUserCart(user);
        CartItem isPresent = cartItemRepository.findByCartAndProductAndSize(cart, product, size);
        if (isPresent == null) {
            // create new CartItem
            CartItem cartItem = new CartItem();
            cartItem.setProduct(product);
            cartItem.setQuantity(quantity);
            cartItem.setUserId(user.getId());
            cartItem.setSize(size);

            cartItem.setMrpPrice(quantity * product.getMrpPrice());
            cartItem.setSellingPrice(quantity * product.getSellingPrice());
            cartItem.setCart(cart); // CHANGE: removed cart.getCartItems().add(cartItem)
            return cartItemRepository.save(cartItem);
        }
        return isPresent;
    }

    @Override
    public Cart findUserCart(User user) {
        Cart cart = cartRepository.findByUserId(user.getId());
        if (cart == null) { // create the cart if missing
            cart = new Cart();
            cart.setUser(user);
            cart = cartRepository.save(cart);
        }
        int totalPrice = 0;
        Double totalDiscountedPrice = 0.0;
        int totalItem = 0;
        if (cart.getCartItems() != null) { // a new cart may have no list
            for (CartItem cartItem : cart.getCartItems()) {
                totalPrice += cartItem.getMrpPrice();
                totalDiscountedPrice += cartItem.getSellingPrice();
                totalItem += cartItem.getQuantity();
            }
        }
        cart.setTotalMrpPrice(totalPrice);
        cart.setTotalItem(totalItem);
        cart.setTotalSellingPrice(totalDiscountedPrice);
        // totalPrice=> MrpPrice & totalDiscountedPrice => SellingPrice
        cart.setDiscount(calculateDiscountPercentage(totalPrice, totalDiscountedPrice));
        return cart;
    }

    // int sellingPrice or double sellingPrice
    private int calculateDiscountPercentage(int mrpPrice, double sellingPrice) {
        if (mrpPrice <= 0) {
            return 0;
            // throw new IllegalArgumentException("Actual price must be greater than 0");
        }
        double discount = mrpPrice - sellingPrice;
        // convert this discount into percentage
        double discountPercentage = (discount / mrpPrice) * 100;
        return (int) discountPercentage;
    }

}