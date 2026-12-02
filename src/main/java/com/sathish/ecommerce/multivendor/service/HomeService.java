package com.sathish.ecommerce.multivendor.service;

import modal.HomeCategory;
import modal.Home;
import java.util.List;

public interface HomeService {
    public Home createHomePageData(List<HomeCategory> allCategories);

}
