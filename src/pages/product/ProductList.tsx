import { Box, Typography } from "@mui/material";
import ProductCard from "./ProductCard";
import type { Product } from "../../types/productTypes";


type ProductListProps = {
  productList : Product[]
};

const ProductList = ({productList}:ProductListProps) => {
  // console.log("this component rendered");

  // console.log(productList ? productList.length : 0);

  return (
    <Box
      component="div"
      width="100%"
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      }}
    >
      { productList.length > 0 ? (
        productList.map((p) => {
          return <ProductCard key={p.id} product={p} />;
        })
      ) : (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "90vh",
            width: "100%",
          }}
        >
          <Typography variant="h2"></Typography>
        </Box>
      )}
    </Box>
  );
};

export default ProductList;
