package com.sathish.ecommerce.multivendor.service;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sathish.ecommerce.multivendor.modal.Deal;

public interface DealService {
    List<Deal> getDeals();

    Deal createDeal(Deal deal);

    Deal updateDeal(Deal deal);

    Deal deletDeal(Deal deal);
}
