package com.sathish.ecommerce.multivendor.service;

import java.util.List;
import java.util.Set;

import com.sathish.ecommerce.multivendor.domain.OrderStatus;
import com.sathish.ecommerce.multivendor.modal.Cart;
import com.sathish.ecommerce.multivendor.modal.Order;
import com.sathish.ecommerce.multivendor.modal.OrderItem;
import com.sathish.ecommerce.multivendor.modal.User;
import com.stripe.model.Address;

public interface OrderService {
    Set<Order> createOrder(User user, Address shippAddress, Cart cart);

    Order findOrderById(long id);

    List<Order> usersOrderHistory(Long userId);

    List<Order> sellersOrder(Long sellerId);

    Order updateOrderStatus(Long orderId, OrderStatus orderStatus) throws Exception;

    Order cancelOrder(Long orderId, User user) throws Exception;

    OrderItem getOrderItemById(Long id) throws Exception;

}
