package com.sathish.ecommerce.multivendor.request;

import lombok.Data;
import java.util.List;

@Data
public class CreateReviewRequest {
    private String reviewText;
    private double reviewRating;
    // In the review user can upload image in the review, so we need to add a list
    // of images in the request
    private List<String> productImages;
}
