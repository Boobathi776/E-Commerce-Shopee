import { Box, Button, CardMedia, Rating, Typography } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import { products } from "../../store/slices/productSlice";
import { useParams } from "react-router-dom";
import { addCartItem } from "../../store/slices/cartSlice";
import type { Product } from "../../types/productTypes";

const SingleProductDetails = () => {
  const { id } = useParams();
  const productList = useAppSelector(products);
  const dispatch = useAppDispatch();

  const product = productList.find((p) => p.id === Number(id));
  const discountPrice = product && ( product.price -(product.price * (product.discountPercentage ? product.discountPercentage : 0)) / 100).toFixed(3);

  function handleAddCartItem(product : Product)
  {
        console.log(product.id);
        dispatch(addCartItem({product: product,quantity : 1}));
  }

  // function handleBuyNow(productId :number)
  // {
  //   dispatch(reduceQuantity(productId));
  // }

  return product && (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "400px 1fr" },
        gap: 4,
        p: 4,
      }}
    >
      {/* Left Image */}
      <Box
        sx={{
          position: { md: "sticky",xs:"sticky" },
          top: 60,
          alignSelf:"start"
        }}
      >
        <CardMedia
          component="img"
          src={product?.images[0]}
          alt={product?.title}
          sx={{ width: "100%", borderRadius: 2 }}
        />
      </Box>

       {/* Right Content */}
      <Box>
        <Typography variant="h4" gutterBottom>
          {product?.title}
        </Typography>

        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Brand: {product?.brand}
        </Typography>

        {/* <Typography variant="h5" color="error" gutterBottom>
          ₹{product.category}
        </Typography> */}

        <Typography variant="h5" color="error" gutterBottom>
          ₹{discountPrice}
        </Typography>

        <Typography variant="h5" color="textSecondary" sx={{textDecorationLine:"line-through"}} gutterBottom>
          ₹{product?.price}
        </Typography>

        <Typography variant="h5" color="success" gutterBottom>
          %{product?.discountPercentage}
        </Typography>

        <Rating value={product?.rating} precision={0.1} readOnly />
        <Typography component="span" variant="h6" gutterBottom>({product?.rating})</Typography>

        <Typography variant="body1" sx={{ mt: 2 }} textAlign="justify" width="80%">
          {product?.description}
        </Typography>

        <Box width="70%">
          <Button fullWidth  sx={{mt:2,backgroundColor:"var(--add-to-cart-btn-bgcolor)",color:"var(--add-to-cart-btn-color)"}} onClick={()=>handleAddCartItem(product)} >
              Add to Cart
          </Button>
          <Button fullWidth  sx={{mt:2,backgroundColor:"var( --buy-now-btn-bgcolor)",color:"var( --buy-now-btn-color)"}} >
              Buy Now
          </Button>
        </Box>
        {/* Placeholder content to enable scrolling */}
        {/* <Box sx={{ height: 800 }} /> */}
      </Box>
    </Box>
  );
};

export default SingleProductDetails;
