package com.sathish.ecommerce.multivendor.service.impl;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class WishlistServiceimpl implements WishlistService {
    private final WatchlistRepository watchlistRepository;

    @Override
    public Wishlist createWishlist(User user) {
        wishlist wishlist = new wishlist();
        wishlist.setUser(user);
        return wishlistRepository.save(wishlist);
    }

    @Override
    public Wishlist getWishlistByUserId(User user) {
        Wishlist wishlist = wishlistRepository.findByUserId(user.getId());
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
        return wishlistRepository.save(wishlist);
    }
}
