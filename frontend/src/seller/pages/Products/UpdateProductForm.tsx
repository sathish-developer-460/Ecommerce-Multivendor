import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import {
    TextField,
    Button,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    Grid,
    CircularProgress,
    IconButton,
    Snackbar,
    Alert,
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon from "@mui/icons-material/Close";
import { colors } from "../../../data/Filter/color";
import { useAppDispatch, useAppSelector } from "../../../ReduxToolkit/Store";
import { updateProduct } from "../../../ReduxToolkit/Seller/sellerProductSlice";
import { uploadToCloudinary } from "../../../Util/uploadToCloudinary";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../../../ReduxToolkit/Customer/ProductSlice";

interface FormValues {
    title: string;
    description: string;
    mrpPrice: number | string;
    sellingPrice: number | string;
    quantity: number | string;
    color: string;
    images: string[];
    sizes: string;
}

const UpdateProductForm = () => {
    const [uploadImage, setUploadingImage] = useState(false);
    const [snackbarOpen, setOpenSnackbar] = useState(false);

    const dispatch = useAppDispatch();
    const sellerProduct = useAppSelector(store => store.sellerProduct);
    const product = useAppSelector(store => store.products.product);
    const { productId } = useParams();

    const formik = useFormik<FormValues>({
        initialValues: {
            title: "",
            description: "",
            mrpPrice: 0,
            sellingPrice: 0,
            quantity: 0,
            color: "",
            images: [],
            sizes: "",
        },
        onSubmit: (values) => {
            // send only the fields the backend lets a seller edit
            const payload = {
                title: values.title,
                description: values.description,
                mrpPrice: Number(values.mrpPrice) || 0,
                sellingPrice: Number(values.sellingPrice) || 0,
                quantity: Number(values.quantity) || 0,
                color: values.color,
                images: values.images,
                sizes: values.sizes,
            };
            dispatch(updateProduct({ productId: Number(productId), product: payload }));
        },
    });

    const handleImageChange = async (event: any) => {
        const file = event.target.files[0];
        if (!file) return;
        setUploadingImage(true);
        const image = await uploadToCloudinary(file);
        formik.setFieldValue("images", [...formik.values.images, image]);
        setUploadingImage(false);
    };

    const handleRemoveImage = (index: number) => {
        const updatedImages = [...formik.values.images];
        updatedImages.splice(index, 1);
        formik.setFieldValue("images", updatedImages);
    };

    // load the product being edited
    useEffect(() => {
        dispatch(fetchProductById(Number(productId)));
    }, [dispatch, productId]);

    // fill the form once the right product has arrived
    useEffect(() => {
        if (product && String(product.id) === productId) {
            formik.setValues({
                title: product.title || "",
                description: product.description || "",
                mrpPrice: product.mrpPrice || 0,
                sellingPrice: product.sellingPrice || 0,
                quantity: product.quantity || 0,
                color: product.color || "",
                images: product.images || [],
                sizes: product.sizes || "",
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [product, productId]);

    useEffect(() => {
        if (sellerProduct.productUpdated || sellerProduct.error) {
            setOpenSnackbar(true);
        }
    }, [sellerProduct.productUpdated, sellerProduct.error]);

    return (
        <div>
            <h1 className="pb-2 font-bold text-xl">Edit Product</h1>
            <form onSubmit={formik.handleSubmit} className="space-y-4 p-4">
                <Grid container spacing={2}>
                    <Grid className="flex flex-wrap gap-5" size={12}>
                        <input
                            type="file"
                            accept="image/*"
                            id="fileInput"
                            style={{ display: "none" }}
                            onChange={handleImageChange}
                        />

                        <label className="relative" htmlFor="fileInput">
                            <span className="w-24 h-24 cursor-pointer flex items-center justify-center p-3 border rounded-md border-gray-400">
                                <AddPhotoAlternateIcon className="text-gray-700" />
                            </span>
                            {uploadImage && (
                                <div className="absolute left-0 right-0 top-0 bottom-0 w-24 h-24 flex justify-center items-center">
                                    <CircularProgress />
                                </div>
                            )}
                        </label>

                        <div className="flex flex-wrap gap-2">
                            {formik.values.images.map((image, index) => (
                                <div className="relative" key={index}>
                                    <img
                                        className="w-24 h-24 object-cover"
                                        src={image}
                                        alt={`ProductImage ${index + 1}`}
                                    />
                                    <IconButton
                                        onClick={() => handleRemoveImage(index)}
                                        size="small"
                                        color="error"
                                        sx={{ position: "absolute", top: 0, right: 0, outline: "none" }}
                                    >
                                        <CloseIcon sx={{ fontSize: "1rem" }} />
                                    </IconButton>
                                </div>
                            ))}
                        </div>
                    </Grid>

                    <Grid size={12}>
                        <TextField
                            fullWidth
                            id="title"
                            name="title"
                            label="Title"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            required
                        />
                    </Grid>

                    <Grid size={12}>
                        <TextField
                            multiline
                            rows={4}
                            fullWidth
                            id="description"
                            name="description"
                            label="Description"
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            required
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <TextField
                            fullWidth
                            id="mrpPrice"
                            name="mrpPrice"
                            label="MRP Price"
                            type="number"
                            value={formik.values.mrpPrice}
                            onChange={formik.handleChange}
                            required
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <TextField
                            fullWidth
                            id="sellingPrice"
                            name="sellingPrice"
                            label="Selling Price"
                            type="number"
                            value={formik.values.sellingPrice}
                            onChange={formik.handleChange}
                            required
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <TextField
                            fullWidth
                            id="quantity"
                            name="quantity"
                            label="Stock Quantity"
                            type="number"
                            value={formik.values.quantity}
                            onChange={formik.handleChange}
                            required
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <FormControl fullWidth required>
                            <InputLabel id="color-label">Color</InputLabel>
                            <Select
                                labelId="color-label"
                                id="color"
                                name="color"
                                value={formik.values.color}
                                onChange={formik.handleChange}
                                label="Color"
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                {colors.map((color) => (
                                    <MenuItem key={color.name} value={color.name}>
                                        <div className="flex gap-3">
                                            <span
                                                style={{ backgroundColor: color.hex }}
                                                className={`h-5 w-5 rounded-full ${color.name === "White" ? "border" : ""}`}
                                            ></span>
                                            <p>{color.name}</p>
                                        </div>
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <FormControl fullWidth required>
                            <InputLabel id="sizes-label">Sizes</InputLabel>
                            <Select
                                labelId="sizes-label"
                                id="sizes"
                                name="sizes"
                                value={formik.values.sizes}
                                onChange={formik.handleChange}
                                label="Sizes"
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>
                                <MenuItem value="FREE">FREE</MenuItem>
                                <MenuItem value="S">S</MenuItem>
                                <MenuItem value="M">M</MenuItem>
                                <MenuItem value="L">L</MenuItem>
                                <MenuItem value="XL">XL</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid size={12}>
                        <Button
                            sx={{ p: "14px" }}
                            color="primary"
                            variant="contained"
                            fullWidth
                            type="submit"
                            disabled={sellerProduct.loading}
                        >
                            {sellerProduct.loading ? (
                                <CircularProgress size="small" sx={{ width: "27px", height: "27px" }} />
                            ) : (
                                "Update Product"
                            )}
                        </Button>
                    </Grid>
                </Grid>
            </form>

            <Snackbar
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={() => setOpenSnackbar(false)}
            >
                <Alert
                    onClose={() => setOpenSnackbar(false)}
                    severity={sellerProduct.error ? "error" : "success"}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {sellerProduct.error ? sellerProduct.error : "Product updated successfully"}
                </Alert>
            </Snackbar>
        </div>
    );
};

export default UpdateProductForm;