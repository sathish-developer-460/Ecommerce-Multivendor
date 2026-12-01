package com.sathish.ecommerce.multivendor.controller;

import com.sathish.ecommerce.multivendor.service.PaymentService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/payment")

public class PaymentController {
    private final PaymentService paymentService;
}
