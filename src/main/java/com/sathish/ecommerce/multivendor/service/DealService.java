package com.sathish.ecommerce.multivendor.service;

import java.util.List;

import com.sathish.ecommerce.multivendor.modal.Deal;

public interface DealService {
    List<Deal> getDeals();

    Deal createDeal(Deal deal);

    Deal updateDeal(Deal deal, Long id);

    void deletDeal(Long id) throws Exception;
}
