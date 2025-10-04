import { Box } from "@mui/material";
import Filter from "./Filter";
import ProductList from "./ProductList";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import { selectFilterCategories } from "../../store/slices/filterCategorySlice";
import { useEffect, useState } from "react";
import { type Product } from "../../types/productTypes";
import {
  fetchProducts,
  products,
} from "../../store/slices/productSlice";

const ProductPage = () => {
  const dispatch = useAppDispatch();

  const filterCategory = useAppSelector(selectFilterCategories);
  const productList = useAppSelector(products);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  useEffect(() => {
    const url = filterCategory ? filterCategory?.url : "https://dummyjson.com/products";
    dispatch(fetchProducts(url));
  }, [filterCategory]);


  useEffect(() => {
    if (filterCategory) {
        setFilteredProducts(productList.filter(p=>p.category===filterCategory?.slug))
    }
    else 
    {
        setFilteredProducts(productList);
    }
  }, [filterCategory,productList]);

  return (
    <Box
      sx={{
        width: "98%",
        m: "auto",
        display: "grid",
        gridTemplateColumns: "20% 80%",
      }}
    >
      <Filter  filterCategory = {filterCategory}/>
      <ProductList productList={filteredProducts}/> 
    </Box>
  );
};

export default ProductPage;
