import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Button, Divider, Modal } from "@mui/material";
import { teal } from "@mui/material/colors";
import StarIcon from "@mui/icons-material/Star";
import ShieldIcon from "@mui/icons-material/Shield";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import WalletIcon from "@mui/icons-material/Wallet";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SimilarProduct from "./SimilarProduct";
import ZoomableImage from "../Products/ProductDetails/ZoomableImage";
import ProductReviewCard from "../Review/ProductReviewCard";
import RatingCard from "../Review/RatingCard";
import { useAppDispatch, useAppSelector } from "../../../ReduxToolkit/Store";
import { fetchProductById, getAllProducts } from "../../../ReduxToolkit/Customer/ProductSlice";
import { addItemToCart } from "../../../ReduxToolkit/Customer/CartSlice";
import { fetchReviewsByProductId } from "../../../ReduxToolkit/Customer/ReviewSlice";
import { addProductToWishlist } from "../../../ReduxToolkit/Customer/WishlistSlice"; // CHANGE

const modalStyle = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    height: "100%",
    boxShadow: 24,
    outline: "none",
};

const ProductDetails = () => {
    const [open, setOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const dispatch = useAppDispatch();
    const products = useAppSelector(store => store.products);
    const review = useAppSelector(store => store.review);
    const navigate = useNavigate();
    const { productId, categoryId } = useParams();
    const product = products.product;

    useEffect(() => {
        setSelectedImage(0);
        setQuantity(1);
        if (productId) {
            dispatch(fetchProductById(Number(productId)));
            dispatch(fetchReviewsByProductId({ productId: Number(productId) }));
        }
        dispatch(getAllProducts({ category: categoryId }));
    }, [productId, categoryId, dispatch]);

    const handleAddCart = () => {
        if (!localStorage.getItem("jwt")) { navigate("/login"); return; } // CHANGE

        dispatch(addItemToCart({
            jwt: localStorage.getItem("jwt"),
            request: { productId: Number(productId), size: "FREE", quantity },
        }));
    };

    const handleAddWishlist = () => { // CHANGE
        if (!localStorage.getItem("jwt")) { navigate("/login"); return; }

        dispatch(addProductToWishlist({ productId: Number(productId) }));
    };

    return (
        <div className="px-5 lg:px-20 pt-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <section className="flex flex-col lg:flex-row gap-5">
                    <div className="w-full lg:w-[15%] flex flex-wrap lg:flex-col gap-3">
                        {product?.images.map((item: string, index: number) => (
                            <img key={index} onClick={() => setSelectedImage(index)}
                                className="lg:w-full w-[50px] cursor-pointer rounded-md" src={item} alt="" />
                        ))}
                    </div>
                    <div className="w-full lg:w-[85%]">
                        <img onClick={() => setOpen(true)} className="w-full rounded-md cursor-zoom-in"
                            src={product?.images[selectedImage]} alt="" />
                    </div>
                    <Modal open={open} onClose={() => setOpen(false)}>
                        <Box sx={modalStyle}>
                            <ZoomableImage src={product?.images[selectedImage]} alt="" />
                        </Box>
                    </Modal>
                </section>

                <section>
                    <h1 className="font-bold text-lg text-primary-color">
                        {product?.seller?.businessDetails.businessName}
                    </h1>
                    <p className="text-gray-500 font-semibold">{product?.title}</p>

                    <div className="flex justify-between items-center py-2 border w-[180px] px-3 mt-5">
                        <div className="flex gap-1 items-center">
                            <span>4</span>
                            <StarIcon sx={{ color: teal[500], fontSize: "17px" }} />
                        </div>
                        <Divider orientation="vertical" flexItem />
                        <span>234 Ratings</span>
                    </div>

                    <div className="price flex items-center gap-3 mt-5 text-2xl">
                        <span className="font-sans text-gray-800">₹{product?.sellingPrice}</span>
                        <span className="line-through text-gray-400">₹{product?.mrpPrice}</span>
                        <span className="text-primary-color font-semibold">{product?.discountPercent}% off</span>
                    </div>
                    <p className="text-sm">Inclusive of all taxes. Free Shipping above ₹1500.</p>

                    <div className="mt-7 space-y-3">
                        <div className="flex items-center gap-4">
                            <ShieldIcon sx={{ color: teal[500] }} />
                            <p>Authentic & Quality Assured</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <WorkspacePremiumIcon sx={{ color: teal[500] }} />
                            <p>100% money back guarantee</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <LocalShippingIcon sx={{ color: teal[500] }} />
                            <p>Free Shipping & Returns</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <WalletIcon sx={{ color: teal[500] }} />
                            <p>Pay on delivery might be available</p>
                        </div>
                    </div>

                    <div className="mt-7 space-y-2">
                        <h1>QUANTITY</h1>
                        <div className="flex items-center gap-2 w-[140px] justify-between">
                            <Button disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>
                                <RemoveIcon />
                            </Button>
                            <span>{quantity}</span>
                            <Button onClick={() => setQuantity(quantity + 1)}>
                                <AddIcon />
                            </Button>
                        </div>
                    </div>

                    <div className="mt-12 flex items-center gap-5">
                        <Button onClick={handleAddCart} fullWidth variant="contained"
                            startIcon={<AddShoppingCartIcon />} sx={{ py: "1rem" }}>
                            Add To Bag
                        </Button>
                        <Button onClick={handleAddWishlist} fullWidth variant="outlined"
                            startIcon={<FavoriteBorderIcon />} sx={{ py: "1rem" }}> {/* CHANGE */}
                            Wishlist
                        </Button>
                    </div>

                    <div className="mt-5">
                        <p>{product?.description}</p>
                    </div>

                    <div className="mt-12 space-y-5">
                        <h1 className="font-semibold text-lg">Review & Ratings</h1>
                        <RatingCard totalReview={review.reviews.length} />
                        {review.reviews.map((item) => (
                            <div key={item.id} className="space-y-5">
                                <ProductReviewCard item={item} />
                                <Divider />
                            </div>
                        ))}
                        <Button onClick={() => navigate(`/reviews/${productId}`)}>
                            View All {review.reviews.length} Reviews
                        </Button>
                    </div>
                </section>
            </div>

            <div className="mt-20">
                <h1 className="text-lg font-bold">Similar Product</h1>
                <div className="pt-5">
                    <SimilarProduct />
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;