package com.sathish.ecommerce.multivendor.service.impl;

import org.springframework.stereotype.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.beans.factory.annotation.Qualifier;

import com.sathish.ecommerce.multivendor.modal.Product;
import com.sathish.ecommerce.multivendor.modal.User;
import com.sathish.ecommerce.multivendor.modal.Wishlist;
import com.sathish.ecommerce.multivendor.service.WishlistService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class WishlistServiceimpl implements WishlistService {
    @Qualifier("wishlistRepository")
    private final JpaRepository<Wishlist, Long> watchlistRepository;

    @Override
    public Wishlist createWishlist(User user) {
        Wishlist wishlist = new Wishlist();
        wishlist.setUser(user);
        return watchlistRepository.save(wishlist);
    }

    @Override
    public Wishlist getWishlistByUserId(User user) {
        Wishlist wishlist = watchlistRepository.findAll().stream()
                .filter(item -> item.getUser().getId().equals(user.getId()))
                .findFirst()
                .orElse(null);
        if (wishlist == null) {
            wishlist = createWishlist(user);
        }
        return wishlist;
    }

    @Override
    public Wishlist addProductToWishlist(User user, Product product) {
        Wishlist wishlist = getWishlistByUserId(user);
        if (wishlist.getProducts().contains(product)) {
            wishlist.getProducts().remove(product);
        } else
            wishlist.getProducts().add(product);
        return watchlistRepository.save(wishlist);
    }
}
