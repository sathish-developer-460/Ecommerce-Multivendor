package com.sathish.ecommerce.multivendor.repository;

import java.util.List;

import com.sathish.ecommerce.multivendor.modal.Watchlist;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WatchlistRepository extends JpaRepository<Watchlist, Long> {
    Watchlist findByUserId(Long userId);

}
