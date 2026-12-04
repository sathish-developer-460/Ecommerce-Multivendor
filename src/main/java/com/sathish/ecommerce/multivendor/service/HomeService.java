package com.sathish.ecommerce.multivendor.service;

import com.sathish.ecommerce.multivendor.modal.HomeCategory;
import com.sathish.ecommerce.multivendor.modal.Home;
import java.util.List;

public interface HomeService {
    public Home createHomePageData(List<HomeCategory> allCategories);

}
