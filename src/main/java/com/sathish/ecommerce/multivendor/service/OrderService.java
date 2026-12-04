package com.sathish.ecommerce.multivendor.service;

import java.util.List;
import java.util.Set;

import com.sathish.ecommerce.multivendor.domain.OrderStatus;
import com.sathish.ecommerce.multivendor.modal.Address;
import com.sathish.ecommerce.multivendor.modal.Cart;
import com.sathish.ecommerce.multivendor.modal.Order;
import com.sathish.ecommerce.multivendor.modal.OrderItem;
import com.sathish.ecommerce.multivendor.modal.User;

public interface OrderService {

    // Address must be YOUR modal.Address, not com.stripe.model.Address
    Set<Order> createOrder(User user, Address shippingAddress, Cart cart);

    Order findOrderById(long id);

    List<Order> usersOrderHistory(Long userId);

    List<Order> sellersOrder(Long sellerId);

    Order updateOrderStatus(Long orderId, OrderStatus orderStatus);

    Order cancelOrder(Long orderId, User user);

    OrderItem getOrderItemById(Long id) throws Exception;
}