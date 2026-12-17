// import { Delete } from "@mui/icons-material";
// import { Avatar, Box, Grid, IconButton, Rating } from "@mui/material";
// import { red } from "@mui/material/colors";
// import React from "react";
// const ReviewCard = () => {
//     return (
//         <div className="flex justify-between border">
//             <Grid container spacing={9}>
//                 <Grid item xs={1}>
//                     <Box>
//                         <Avatar className="text-white" sx={{ width: 56, height: 56, bgcolor: "#9155FD" }}>
//                             Z
//                         </Avatar>
//                     </Box>
//                 </Grid>
//                 <Grid item xs={9}>
//                     <div className="space-y-2">
//                         <div>
//                             <p className="font-semibold text-lg">Zosh</p>
//                             <p className="opacity-70">2024-09-27T23:16:07.478333</p>
//                         </div>
//                     </div>
//                     <Rating readOnly value={4} precision={1} />
//                     <p> value for money product, great product</p>

//                     <div>
//                         <img className="w-24 h-24 object-cover" src="http://res.cloudinary.com/dxoqwusir/image/upload/v1727459152/purchased_product_b19fgy.jpg" alt="" />
//                     </div>

//                 </Grid>
//                 <IconButton>
//                     <Delete sx={{ color: red[700] }} />
//                 </IconButton>
//             </Grid>
//         </div >
//     )
// }
// export default ReviewCard;




import { Delete } from "@mui/icons-material";
import { Avatar, Box, Grid, IconButton, Rating } from "@mui/material";
import { red } from "@mui/material/colors";

const ReviewCard = () => {
    return (
        <div className="flex justify-between border p-4">
            <Grid container spacing={2} sx={{alignItems: "flex-start"}}>

                {/* User Avatar */}
                <Grid size={{ xs: 2, sm: 1 }}>
                    <Box>
                        <Avatar
                            className="text-white"
                            sx={{
                                width: 56,
                                height: 56,
                                bgcolor: "#9155FD"
                            }}
                        >
                            Z
                        </Avatar>
                    </Box>
                </Grid>

                {/* Review Details */}
                <Grid size={{ xs: 8, sm: 9 }}>
                    <div className="space-y-2">
                        <div>
                            <p className="font-semibold text-lg">Zosh</p>
                            <p className="opacity-70">
                                2024-09-27T23:16:07.478333
                            </p>
                        </div>

                        <Rating readOnly value={4} precision={1} />

                        <p>Value for money product, great product.</p>

                        <div>
                            <img
                                className="w-24 h-24 object-cover"
                                src="http://res.cloudinary.com/dxoqwusir/image/upload/v1727459152/purchased_product_b19fgy.jpg"
                                alt="Purchased product"
                            />
                        </div>
                    </div>
                </Grid>

                {/* Delete Button */}
                <Grid size={{ xs: 2 }}>
                    <IconButton>
                        <Delete sx={{ color: red[700] }} />
                    </IconButton>
                </Grid>

            </Grid>
        </div>
    );
};

export default ReviewCard;
