package com.sathish.ecommerce.multivendor.service;

import org.springframework.stereotype.Service;

import com.sathish.ecommerce.multivendor.modal.Seller;
import com.sathish.ecommerce.multivendor.modal.SellerReport;
import com.sathish.ecommerce.multivendor.repository.SellerReportRepository;

@Service
public class SellerReportServiceImpl implements SellerReportService {

    private final SellerReportRepository sellerReportRepository;

    @Override
    public SellerReport getSellerReport(Seller seller) {
        SellerReport sr = sellerReportRepository.findBySellerId(seller.getId());
        if (sr == null) {
            SellerReport newReport = new SellerReport();
            newReport.setSeller(seller);
            return sellerReportRepository.save(newReport);
        }
        return sr;
    }

    @Override
    public SellerReport updateSellerReport(String sellerReport) {
        return sellerReportRepository.save(sellerReport);
    }
}
