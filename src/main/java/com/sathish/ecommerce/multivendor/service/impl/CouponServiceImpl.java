package com.sathish.ecommerce.multivendor.service.impl;

import java.time.LocalDate;

import com.sathish.ecommerce.multivendor.modal.Cart;
import com.sathish.ecommerce.multivendor.modal.Coupon;
import com.sathish.ecommerce.multivendor.modal.User;
import com.sathish.ecommerce.multivendor.repository.CartRepository;
import com.sathish.ecommerce.multivendor.repository.CouponRepository;

public class CouponServiceImpl implements CouponService {

    private final CouponRepository couponRepository;
    private final CartRepository cartRepository;

    @Override
    public Cart applyCoupon(String code, double orderValue, User user) throws Exception{
        Coupon coupon = couponRepository.findByCode(code);
        Cart cart = cartRepository.findByUserId(user.getId());
        if(coupon == null){
            throws new Exception("coupon not valid");
        }
        if(user.getUserCoupons().contains(coupon)){
            throw new Exception("coupon already used");
        }
        if(orderValue<coupon.getMinimumOrderValue()){
            throw new Exception("valid for minimum order value " + coupon.getMinimumOrderValue());
        }
        if(coupon.isActive()&& LocalDate.now().isAfter(coupon.getValidityStartDate()) && LocalDate.now().isBefore(coupon.getValidityEndDate())){
            user.getUsedCoupons().add(coupon);
            userRepository.save(user);
            double discountedPrice = ( cart.getTotalSellingPrice()+coupon.getDiscountPercentage()) /100; 
            cart.setTotalSellingPrice(cart.getTotalSellingPrice() - discountedPrice);
            cart.setCouponCode(code);
            cartRepository.save(cart);

        }
        throw new Exception("coupon not valid");
    
        
    }

    @Override
    public Cart removeCoupon(String code, User user) {
        return null;
    }

    @Override
    public Coupon findCouponById(Long id) {

    }
}
