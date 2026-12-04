package com.sathish.ecommerce.multivendor.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.sathish.ecommerce.multivendor.modal.Transaction;

public interface TransactionRepository
        extends JpaRepository<Transaction, Long> {

    List<Transaction> findBySellerId(Long sellerId);

}
