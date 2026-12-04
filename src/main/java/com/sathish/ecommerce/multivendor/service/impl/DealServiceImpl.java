package com.sathish.ecommerce.multivendor.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.sathish.ecommerce.multivendor.modal.Deal;
import com.sathish.ecommerce.multivendor.modal.HomeCategory;
import com.sathish.ecommerce.multivendor.repository.DealRepository;
import com.sathish.ecommerce.multivendor.repository.HomeCategoryRepository;
import com.sathish.ecommerce.multivendor.service.DealService;
import com.sathish.ecommerce.multivendor.service.impl.DealServiceImpl;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DealServiceImpl implements DealService {
    private final DealRepository dealRepository;
    private final HomeCategoryRepository homeCategoryRepository;

    @Override
    public List<Deal> getDeals() {
        return dealRepository.findAll();
    }

    @Override
    public Deal createDeal(Deal deal) {
        HomeCategory category = homeCategoryRepository
                .findById(deal.getCategory().getId())
                .orElse(null);
        Deal newDeal = dealRepository.save(deal);
        newDeal.setCategory(category);
        newDeal.setDiscount(deal.getDiscount());
        return dealRepository.save(newDeal);
    }

    @Override
    public Deal updateDeal(Deal deal, Long id) {
        Deal existingDeal = dealRepository.findById(id).orElse(null);
        HomeCategory category = homeCategoryRepository
                .findById(deal.getCategory().getId())
                .orElse(null);

        if (existingDeal != null) {
            if (deal.getDiscount() != null) {
                existingDeal.setDiscount(deal.getDiscount());
            }
            if (category != null) {
                existingDeal.setCategory(category);
            }
            return dealRepository.save(existingDeal);
        }
        throw new RuntimeException("Deal not found");
    }

    @Override
    public void deletDeal(Long id) throws Exception {
        Deal deal = dealRepository.findById(id).orElseThrow(() -> new Exception("deal not found"));
        dealRepository.delete(deal);
    }
}
