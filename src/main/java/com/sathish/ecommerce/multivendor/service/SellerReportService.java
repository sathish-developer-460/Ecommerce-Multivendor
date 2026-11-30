package com.sathish.ecommerce.multivendor.service;

import com.sathish.ecommerce.multivendor.modal.SellerReport;
import com.sathish.ecommerce.multivendor.modal.Seller;

public interface SellerReportService {
    SellerReport getSellerReport(Seller seller);

    SellerReport updateSellerReport(SellerReport sellerReport);

}
