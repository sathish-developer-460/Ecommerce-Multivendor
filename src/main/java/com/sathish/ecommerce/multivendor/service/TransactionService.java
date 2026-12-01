package com.sathish.ecommerce.multivendor.service;

import modal.Order;
import modal.Seller;
import modal.Transaction;
import java.util.List;

public interface TransactionService {
    Transaction createTransaction(Order order);

    List<Transaction> getTransactionsBySellerId(Seller seller);

    List<Transaction> getAllTransactions();

}
