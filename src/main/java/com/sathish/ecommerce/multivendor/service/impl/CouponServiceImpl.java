package com.sathish.ecommerce.multivendor.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import com.sathish.ecommerce.multivendor.service.CouponService;
import com.sathish.ecommerce.multivendor.modal.Cart;
import com.sathish.ecommerce.multivendor.modal.Coupon;
import com.sathish.ecommerce.multivendor.modal.User;
import com.sathish.ecommerce.multivendor.repository.CartRepository;
import com.sathish.ecommerce.multivendor.repository.CouponRepository;
import com.sathish.ecommerce.multivendor.repository.UserRepository;

@Service
public class CouponServiceImpl implements CouponService {

    private final CouponRepository couponRepository;
    private final CartRepository cartRepository;
    private final UserRepository userRepository;

    public CouponServiceImpl(CouponRepository couponRepository, CartRepository cartRepository,
            UserRepository userRepository) {
        this.couponRepository = couponRepository;
        this.cartRepository = cartRepository;
        this.userRepository = userRepository;
    }

    @Override
    public Cart applyCoupon(String code, double orderValue, User user) {
        Coupon coupon = couponRepository.findByCode(code);
        Cart cart = cartRepository.findByUserId(user.getId());
        if (coupon == null) {
            throw new IllegalArgumentException("coupon not valid");
        }
        if (user.getUsedCoupons().contains(coupon)) {
            throw new IllegalArgumentException("coupon already used");
        }
        if (orderValue < coupon.getMinimumOrderValue()) {
            throw new IllegalArgumentException("valid for minimum order value " + coupon.getMinimumOrderValue());
        }
        //
        if (coupon.isActive() && LocalDate.now().isAfter(coupon.getValidityStartDate())
                && LocalDate.now().isBefore(coupon.getValidityEndDate())) {
            user.getUsedCoupons().add(coupon);
            userRepository.save(user);
            double discountedPrice = (cart.getTotalSellingPrice() + coupon.getDiscountPercentage()) / 100;
            cart.setTotalSellingPrice(cart.getTotalSellingPrice() - discountedPrice);
            cart.setCouponCode(code);
            return cartRepository.save(cart);

        }
        throw new IllegalArgumentException("coupon not valid");

    }

    @Override
    public Cart removeCoupon(String code, User user) {
        Coupon coupon = couponRepository.findByCode(code);
        if (coupon == null) {
            throw new IllegalArgumentException("coupon not found...");
        }
        Cart cart = cartRepository.findByUserId(user.getId());
        double discountedPrice = (cart.getTotalSellingPrice() * coupon.getDiscountPercentage());
        cart.setTotalSellingPrice(cart.getTotalSellingPrice() + discountedPrice);
        cart.setCouponCode(null);
        return cartRepository.save(cart);
    }

    @Override
    public Coupon findCouponById(Long id) {
        return couponRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("coupon not found"));

    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public Coupon createCoupon(Coupon coupon) {
        return couponRepository.save(coupon);
    }

    @Override
    public List<Coupon> findAllCoupons() {
        return couponRepository.findAll();
    }

    @PreAuthorize("hasRole('ADMIN')")
    public void deleteCoupon(Long id) throws Exception {
        findCouponById(id);
        couponRepository.deleteById(id);
    }

    @Override
    public void deletCoupon(Long id) {
        couponRepository.deleteById(id);
    }
}
