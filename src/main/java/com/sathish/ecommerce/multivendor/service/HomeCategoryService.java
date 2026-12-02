package com.sathish.ecommerce.multivendor.service;

import java.util.List;

import com.sathish.ecommerce.multivendor.modal.HomeCategory;

public interface HomeCategoryService {
    HomeCategory createHomeCategory(HomeCategory homeCategory);

    List<HomeCategory> createCategories(List<HomeCategory> homeCategories);

    HomeCategory updateHomeCategory(HomeCategory homeCategory, Long id);

    List<HomeCategory> getAllHomeCategories();

}