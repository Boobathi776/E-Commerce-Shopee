import {
  Box,
  Button,
  ButtonGroup,
  CardActions,
  CardContent,
  CardMedia,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import {
  addCartItem,
  reduceQuantity,
  removeCartItem,
  selectCartItems,
} from "../../store/slices/cartSlice";
import { products } from "../../store/slices/productSlice";
import { useEffect, useState } from "react";
import ConfirmPopUp from "../../components/ConfirmPopUp";
import type { Product } from "../../types/productTypes";

const Cart = () => {
  const dispatch = useAppDispatch();

  // const productList = useAppSelector(products);
  const cartItems = useAppSelector(selectCartItems);

  const [cartItemCount, setCartItemCount] = useState<number>(0);
  const [withoutDiscountTotalAmount, setWithoutDiscountTotalAmount] = useState<number>();
  const [discountAmount, setDiscountAmount] = useState<number>();

//   Confirm to remove item
const [removeId,setRemoveId] = useState<number | null>(null);
const [isRemoveDialogOpen,setIsRemoveDialogOpen] = useState<boolean>(false);
const [questionMessage,setQuestionMessage] = useState<string>("");

  useEffect(() => {
    if (cartItems) {
      const count = 
        () =>
          cartItems.reduce((acc, val) => {
            acc += val.quantity;
            return acc;
          }, 0);


      setCartItemCount(count);

      const totalCost = cartItems.reduce((acc, val) => {
          return (acc += val.product.price * val.quantity);
      }, 0);

      setWithoutDiscountTotalAmount(totalCost);

      const discountPrice = cartItems.reduce((acc, val) => {
          const discountPrice = Number((val.product.price * (val.product.discountPercentage ? val.product.discountPercentage : 0) / 100).toFixed(3));

          return (acc += ((discountPrice ? discountPrice : 0) * val.quantity));
      }, 0);

      setDiscountAmount(discountPrice);

    }
  }, [cartItems]);


  const reducedTotalAmount =
    (withoutDiscountTotalAmount ? withoutDiscountTotalAmount : 0) -
    (discountAmount ? discountAmount : 0);

  function handleAddCartItem(product: Product) {
    console.log(product.id);
    dispatch(addCartItem({ product: product, quantity: 1 }));
  }

  function handleCartItemQuantity(productId:number)
  {
    dispatch(reduceQuantity(productId));
  }

  function handleRemoveCartItem(productId: number) {
    const matchedProduct = cartItems.find(ci=>ci.product.id===productId);
    if(matchedProduct)
    {
        setQuestionMessage(`Do you want to Remove "${matchedProduct.product.title}" ?`);
        setRemoveId(productId);
        setIsRemoveDialogOpen(true);
    }
  }

  return (
      <Box component="div" width="95%" m="auto" mt={10}>
      <Typography variant="h5">Shopping Cart</Typography>

      <Stack direction="row" gap={2}>
        <Box
          component={Paper}
          elevation={4}
          sx={{
            width: "80%",
            height: "auto",
            p: 2,
            display: "grid",
            gridTemplateColumns: "100%",
          }}
        >
          {cartItems.map((ci) => {
            const selectedItem = ci;
            if (selectedItem) {
              const discountPrice = Number(
                (
                  selectedItem.product.price -
                  (selectedItem.product.price *
                    (selectedItem.product.discountPercentage
                      ? selectedItem.product.discountPercentage
                      : 0)) /
                    100
                ).toFixed(3)
              );
              return (
                <Stack
                  sx={{
                    m: 1,
                    p: 2,
                    display: "grid",
                    gridTemplateColumns: "200px 1fr 150px",
                    borderRadius: 5,
                  }}
                  component={Paper}
                  elevation={2}
                  direction="row"
                >
                  <CardMedia
                    component="img"
                    src={selectedItem.product.images[0]}
                    sx={{
                      width: "220",
                      objectFit:"contain"
                    }}
                  ></CardMedia>

                  <CardContent>
                    <Typography variant="h6">{selectedItem.product.title}</Typography>

                    <Typography variant="body2">
                      {selectedItem.product.description}
                    </Typography>

                    <Typography
                      variant="h6"
                      color="error"
                      component="span"
                      mr={2}
                      sx={{fontWeight:"bold"}}
                    >
                      ₹{discountPrice}
                    </Typography>

                    <Typography
                      component="span"
                      mr={2}
                      sx={{ color:"gray",textDecorationLine: "line-through" }}
                    >
                      ₹{selectedItem.product.price}
                    </Typography>

                    <Typography component="span" color="success" sx={{fontWeight:"bold"}}>
                      {selectedItem.product.discountPercentage}% off
                    </Typography>
                  </CardContent>
                  <CardActions
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <Typography variant="h5">Quantity</Typography>
                    <ButtonGroup>
                      <Button
                        variant="contained"
                        onClick={() => handleCartItemQuantity(selectedItem.product.id)}
                      >
                        <Typography
                          textAlign="center"
                          sx={{ fontSize: 20, fontWeight: "Bold" }}
                        >
                          -
                        </Typography>
                      </Button>

                      <Button variant="outlined" sx={{cursor:"default"}}>
                        <Typography
                          textAlign="center"
                          sx={{
                            color: "black",
                            fontSize: 20,
                            fontWeight: "Bold",
                          }}
                        >
                          {ci.quantity}
                        </Typography>
                      </Button>

                      <Button
                        variant="contained"
                        onClick={() => handleAddCartItem(selectedItem.product)}
                      >
                        <Typography
                          textAlign="center"
                          sx={{ fontSize: 20, fontWeight: "Bold" }}
                        >
                          +
                        </Typography>
                      </Button>
                    </ButtonGroup>
                    <Typography>
                      ₹
                      {((discountPrice ? discountPrice : selectedItem.product.price) *
                        ci.quantity).toFixed(2)}
                    </Typography>

                    <Button color="error" variant="contained" onClick={()=>handleRemoveCartItem(selectedItem.product.id)}>
                        Remove
                    </Button>
                  </CardActions>
                </Stack>
              );
            }
          })}
        </Box>

        {/* Price details */}
        <Box
          sx={{ width: "20%", borderRadius: 3, p: 3, height: 300,position:"sticky",top:100 }}
          component={Paper}
          elevation={4}
        >
          <Typography variant="h5" gutterBottom>Price details</Typography>
          <Divider orientation="horizontal"></Divider>
          <Box sx={{ display: "flex", justifyContent: "space-between",mt:2 }}>
            <Typography gutterBottom>Price({cartItemCount})</Typography>
            <Typography gutterBottom>₹{withoutDiscountTotalAmount?.toFixed(2)}</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between",mt:1 }}>
            <Typography gutterBottom>Discount</Typography>
            <Typography color="success" gutterBottom>
              -₹{discountAmount?.toFixed(2)}
            </Typography>
          </Box>
          <Divider orientation="horizontal" sx={{mb:1}}></Divider>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={{ fontSize: 20 }} gutterBottom>Total Amount</Typography>
            <Typography gutterBottom>₹{reducedTotalAmount.toFixed(2)}</Typography>
          </Box>
          <Divider orientation="horizontal"></Divider>

          <Button fullWidth variant="contained" sx={{mt:4,borderRadius:3,backgroundColor:"var(--proceed-buy-btn-bgcolor )",color:"var(--proceed-buy-btn-color)"}}>
            Proceed to Buy
          </Button>
        </Box>
      </Stack>

      <ConfirmPopUp question={questionMessage} isOpen={isRemoveDialogOpen} setIsDialogOpen={setIsRemoveDialogOpen} onConfirm={()=>{
        if(removeId!==null)
        {
            dispatch(removeCartItem(removeId));
            setRemoveId(null);
        }
      }} ></ConfirmPopUp>
    </Box>
  );
};

export default Cart;
