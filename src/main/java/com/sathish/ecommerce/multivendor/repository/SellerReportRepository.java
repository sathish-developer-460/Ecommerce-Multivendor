package com.sathish.ecommerce.multivendor.repository;

import com.sathish.ecommerce.multivendor.modal.SellerReport;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SellerReportRepository extends JpaRepository<SellerReport, Long> {
    SellerReport findBySellerId(Long sellerId);
}
