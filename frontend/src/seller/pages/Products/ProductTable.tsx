import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Alert, IconButton, styled } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../ReduxToolkit/Store';
import { fetchSellerProducts, deleteProduct } from '../../../ReduxToolkit/Seller/sellerProductSlice';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.common.black,
        color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

export default function ProductTable() {
    const sellerProduct = useAppSelector(store => store.sellerProduct);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    React.useEffect(() => {
        dispatch(fetchSellerProducts(localStorage.getItem("jwt")));
    }, [dispatch]);

    const handleDelete = (id: number | undefined, title: string) => () => {
        if (id === undefined) return;
        if (window.confirm(`Delete "${title}"? This cannot be undone.`)) {
            dispatch(deleteProduct(id));
        }
    };

    return (
        <>
            <h1 className='pb-5 font-bold text-xl'>Products</h1>

            {sellerProduct.error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {sellerProduct.error}
                </Alert>
            )}

            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 700 }} aria-label="products table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell>Images</StyledTableCell>
                            <StyledTableCell align="right">Title</StyledTableCell>
                            <StyledTableCell align="right">MRP</StyledTableCell>
                            <StyledTableCell align="right">Selling Price</StyledTableCell>
                            <StyledTableCell align="right">Color</StyledTableCell>
                            <StyledTableCell align="right">Stock</StyledTableCell>
                            <StyledTableCell align="right">Edit</StyledTableCell>
                            <StyledTableCell align="right">Delete</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sellerProduct.products.map((item) => (
                            <StyledTableRow key={item.id}>
                                <StyledTableCell component="th" scope="row">
                                    <div className='flex gap-1 flex-wrap'>
                                        {item.images?.map((image, index) => (
                                            <img key={index} className='w-20 rounded-md' src={image} alt="" />
                                        ))}
                                    </div>
                                </StyledTableCell>
                                <StyledTableCell align="right">{item.title}</StyledTableCell>
                                <StyledTableCell align="right">₹{item.mrpPrice}</StyledTableCell>
                                <StyledTableCell align="right">₹{item.sellingPrice}</StyledTableCell>
                                <StyledTableCell align="right">{item.color}</StyledTableCell>
                                <StyledTableCell align="right">
                                    {(item.quantity ?? 0) > 0 ? `${item.quantity ?? 0} in stock` : "Out of stock"}
                                </StyledTableCell>
                                <StyledTableCell align="right">
                                    <IconButton
                                        onClick={() => navigate("/seller/update-product/" + item.id)}
                                        color='primary'
                                    >
                                        <EditIcon />
                                    </IconButton>
                                </StyledTableCell>
                                <StyledTableCell align="right">
                                    <IconButton
                                        onClick={handleDelete(item.id, item.title)}
                                        color='error'
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                </StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}