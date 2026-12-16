package com.sathish.ecommerce.multivendor.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sathish.ecommerce.multivendor.modal.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserId(Long userId);

    List<Order> findBySellerId(Long sellerId);
}