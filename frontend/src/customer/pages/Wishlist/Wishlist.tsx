import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../ReduxToolkit/Store'
import { getWishlistByUserId } from '../../../ReduxToolkit/Customer/WishlistSlice';
import WishlistProductCard from './WishlistProductCard';

const Wishlist = () => {
    const dispatch = useAppDispatch();
    const wishlist = useAppSelector(store => store.wishlist)

    useEffect(() => {
        if (localStorage.getItem("jwt")) {
            dispatch(getWishlistByUserId());
        }
    }, [dispatch]);

    const products = wishlist.wishlist?.products || [];

    return (
        <div className='h-[85vh] p-5 lg:p-20'>
            {products.length > 0 ?
                <section>
                    <h1><strong>My Wishlist</strong> {products.length} items</h1>
                    <div className='pt-10 flex flex-wrap gap-5'>
                        {products.map((item) => (
                            <WishlistProductCard key={item.id} item={item} />
                        ))}
                    </div>
                </section> :
                <div className="h-full flex justify-center items-center flex-col">
                    <div className="text-center py-5">
                        <h1 className="text-lg font-medium">hay its feels so light!</h1>
                        <p className="text-gray-500 text-sm">
                            there is nothing in your wishlist, lets add some items
                        </p>
                    </div>
                </div>}
        </div>
    )
}

export default Wishlist