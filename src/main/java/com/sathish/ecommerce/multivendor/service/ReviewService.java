package com.sathish.ecommerce.multivendor.service;

import com.sathish.ecommerce.multivendor.modal.Product;
import com.sathish.ecommerce.multivendor.modal.Review;
import com.sathish.ecommerce.multivendor.modal.User;
import com.sathish.ecommerce.multivendor.request.CreateReviewRequest;

import java.util.List;

public interface ReviewService {
    Review createReview(CreateReviewRequest request, User user, Product product);

    List<Review> getReviewsByProductId(Long productId);

    Review updateReview(Long reviewId, String reviewText, double rating, Long userId) throws Exception;

    void deleteReview(Long reviewId, Long userId) throws Exception;

    Review getReviewById(Long reviewId);
}
