package com.sathish.ecommerce.multivendor.service;

import com.sathish.ecommerce.multivendor.modal.Cart;
import com.sathish.ecommerce.multivendor.modal.Coupon;
import com.sathish.ecommerce.multivendor.modal.User;
import java.util.List;

public interface CouponService {
    Cart applyCoupon(String code, double orderValue, User user);

    Cart removeCoupon(String code, User user);

    Coupon findCouponById(Long id);

    Coupon createCoupon(Coupon coupon);

    List<Coupon> findAllCoupons();

    void deletCoupon(Long id);
}