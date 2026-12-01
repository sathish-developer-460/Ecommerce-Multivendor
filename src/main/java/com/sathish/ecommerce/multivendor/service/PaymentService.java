package com.sathish.ecommerce.multivendor.service;

import java.util.Set;
import com.sathish.ecommerce.multivendor.modal.Order;
import com.sathish.ecommerce.multivendor.modal.PaymentOrder;
import com.sathish.ecommerce.multivendor.modal.User;
import com.razorpay.PaymentLink;

public interface PaymentService {
    PaymentOrder createOrder(User user, Set<Order> orders);

    PaymentOrder getPaymentOrderById(Long orderId);

    PaymentOrder getPaymentOrderByPaymentId(String paymentId);

    Boolean ProceedPaymentOrder(PaymentOrder paymentOrder, String paymentId, String paymentLinkId);

    PaymentLink createRazorpayPaymentLink(User user, Long amount, Long orderId);

    String createStripePaymentLink(User user, Long amount, Long orderId);
}
