
package com.sathish.ecommerce.multivendor.service.impl;

import com.razorpay.RazorpayClient;
import com.razorpay.PaymentLink;
import com.razorpay.Payment;
import com.sathish.ecommerce.multivendor.domain.PaymentOrderStatus;
import com.sathish.ecommerce.multivendor.domain.PaymentStatus;
import com.sathish.ecommerce.multivendor.modal.Order;
import com.sathish.ecommerce.multivendor.modal.User;
import com.sathish.ecommerce.multivendor.modal.PaymentOrder;
import com.sathish.ecommerce.multivendor.repository.OrderRepository;
import com.sathish.ecommerce.multivendor.repository.PaymentOrderRepository;
// If PaymentOrder does not exist, define a placeholder below (remove if already defined elsewhere)
// package com.sathish.ecommerce.multivendor.model;
// public class PaymentOrder {}
import com.sathish.ecommerce.multivendor.service.PaymentService;
import com.stripe.Stripe;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;

import org.json.JSONObject;
import org.springframework.stereotype.Service;

import java.util.Set;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {
    // Implement the methods from PaymentService interface here
    private PaymentOrderRepository paymentOrderRepository;
    private OrderRepository orderRepository;
    private String apiKey = "apikey";
    private String apiSecret = "apiSecret";
    private String stripeSecretKey = "stripesecretKey";

    @Override
    public com.sathish.ecommerce.multivendor.modal.PaymentOrder createOrder(User user, Set<Order> orders) {
        Long amount = orders.stream().mapToLong(Order::getTotalSellingPrice).sum();
        com.sathish.ecommerce.multivendor.modal.PaymentOrder paymentOrder = new com.sathish.ecommerce.multivendor.modal.PaymentOrder();
        paymentOrder.setAmount(amount);
        paymentOrder.setUser(user);
        paymentOrder.setOrders(orders);
        return paymentOrderRepository.save(paymentOrder);
    }

    @Override
    public PaymentOrder getPaymentOrderById(Long orderId) {
        return paymentOrderRepository.findById(orderId).orElseThrow(
                () -> new RuntimeException("Payment Order not found with id: " + orderId));
    }

    @Override
    public PaymentOrder getPaymentOrderByPaymentId(String paymentId) {
        PaymentOrder paymentOrder = paymentOrderRepository.findByPaymentLinkId(paymentId);
        if (paymentOrder == null) {
            throw new RuntimeException("Payment Order not found with provided payment link id: " + paymentId);
        }
        return paymentOrder;
    }

    @Override
    public Boolean ProceedPaymentOrder(com.sathish.ecommerce.multivendor.modal.PaymentOrder paymentOrder,
            String paymentId, String paymentLinkId) {
        if (paymentOrder.getStatus().equals(PaymentOrderStatus.PENDING)) {
            Payment payment;
            try {
                RazorpayClient razorpay = new RazorpayClient(apiKey, apiSecret);
                payment = razorpay.payments.fetch(paymentId);
            } catch (Exception e) {
                throw new RuntimeException("Error verifying Razorpay payment: " + e.getMessage(), e);
            }
            String status = payment.get("status");
            if (status.equals("captured")) {
                Set<Order> orders = paymentOrder.getOrders();
                for (Order order : orders) {
                    order.setPaymentStatus(PaymentStatus.COMPLETED);
                    orderRepository.save(order);
                }
                paymentOrder.setStatus(PaymentOrderStatus.SUCCESS);
                paymentOrderRepository.save(paymentOrder);
                return true;
            }
            paymentOrder.setStatus(PaymentOrderStatus.FAILED);
            paymentOrderRepository.save(paymentOrder);
            return false;
        }
        return false;
    }

    @Override
    public PaymentLink createRazorpayPaymentLink(User user, Long amount, Long orderId) {
        amount = amount * 100; // Convert to paise
        try {
            RazorpayClient razorpay = new RazorpayClient(apiKey, apiSecret);
            JSONObject paymentLinkRequest = new JSONObject();
            paymentLinkRequest.put("amount", amount);
            paymentLinkRequest.put("currency", "INR");
            JSONObject customer = new JSONObject();
            customer.put("name", user.getFullName());
            customer.put("email", user.getEmail());
            paymentLinkRequest.put("customer", customer);

            JSONObject notify = new JSONObject();
            notify.put("email", true);
            paymentLinkRequest.put("notify", notify);
            paymentLinkRequest.put("callback_url", "http://localhost:3000/payment-success/" + orderId);
            paymentLinkRequest.put("callback_method", "get");
            PaymentLink paymentLink = razorpay.paymentLink.create(paymentLinkRequest);

            return paymentLink;
        } catch (Exception e) {
            System.out.println(e.getMessage());
            throw new RuntimeException("Error creating Razorpay payment link: " +
                    e.getMessage());
        }
    }

    @Override
    public String createStripePaymentLink(User user, Long amount, Long orderId) {
        Stripe.apiKey = stripeSecretKey;

        SessionCreateParams params = SessionCreateParams.builder()
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl("http://localhost:3000/payment-success/" + orderId)
                .setCancelUrl("http://localhost:3000/payment-cancel/" + orderId)
                .addLineItem(SessionCreateParams.LineItem.builder()
                        .setQuantity(1L)
                        .setPriceData(SessionCreateParams.LineItem.PriceData.builder()
                                .setCurrency("usd")
                                .setUnitAmount(amount * 100)
                                .setProductData(SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                        .setName("zosh bazaar payment")
                                        .build())
                                .build())
                        .build())
                .build();

        try {
            Session session = Session.create(params);
            return session.getUrl();
        } catch (Exception e) {
            throw new RuntimeException("Error creating Stripe payment link: " + e.getMessage(), e);
        }
    }

}
