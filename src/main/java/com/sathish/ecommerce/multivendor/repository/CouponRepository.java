package com.sathish.ecommerce.multivendor.repository;

import com.sathish.ecommerce.multivendor.modal.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CouponRepository extends JpaRepository<Coupon, Long> {
    Coupon findByCode(String code);
}
