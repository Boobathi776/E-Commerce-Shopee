import {
    Box,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  IconButton,
  Rating,
  Typography,
} from "@mui/material";
import type { Product } from "../../types/productTypes";
import { useState } from "react";
import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  // console.log("card component rendered");

  const [isFavourite, setIsFavourite] = useState<boolean>(false);
  const navigator = useNavigate();

  const discountPrice = ( product.price -(product.price * (product.discountPercentage ? product.discountPercentage : 0)) / 100).toFixed(3);

  function handleClick(id: number) {
    navigator("/product/" + id);
  }

  return (
    <Card
      sx={{
        width: 220,
        maxHeight : 450,
        display: "inline-block",
        borderRadius: 2,
        boxShadow: 3,
        overflow: "hidden",
        "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
        transition: "all 0.2s ease-in-out",
      }}
      component="div"
    >
      <CardMedia
        key={product.id}
        component="img"
        src={product.images[0]}
        alt={product.title}
        sx={{ width: "100%", height: 200, objectFit: "contain", p: 1,cursor:"pointer" }}
        onClick={() => handleClick(product.id)}
      ></CardMedia>

      <CardContent 
        sx={{ p: 2,cursor:"pointer"  }}
        onClick={() => handleClick(product.id)}
        >
        <Typography
          variant="body2"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2, // number of lines
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          {product.title}
        </Typography>

        {/* Brand */}
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          {product.brand}
        </Typography>

        {/* Price & Discount */}
        <Box sx={{ mt: 1 }}>
          <Typography
            variant="body1"
            component="span"
            sx={{ fontWeight: "bold", color: "error.main" }}
          >
            ₹{discountPrice}
          </Typography>
            <Typography
              variant="body2"
              component="span"
              sx={{
                textDecoration: "line-through",
                color: "text.secondary",
                ml: 1,
              }}
            >
              ₹{product.price} 
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "success",
                fontWeight:"bold",
              }}
            >
              (%{product.discountPercentage}) 
            </Typography>
        </Box>

         {/* Rating */}
        <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" />
          <Typography variant="caption" sx={{ ml: 0.5 }}>
            ({product.rating.toFixed(1)})
          </Typography>
        </Box>

      </CardContent>
      <CardActions>
        <IconButton onClick={() => setIsFavourite((prev) => !prev)}>
          {isFavourite ? <Favorite color="error" /> : <FavoriteBorder />}
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
