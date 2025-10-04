import {
  AccountCircleOutlined,
  AccountCircleRounded,
  Search,
  ShoppingCartOutlined,
  ShoppingCartRounded,
} from "@mui/icons-material";
import {
  AppBar,
  Badge,
  Button,
  InputAdornment,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { selectCartItems } from "../store/slices/cartSlice";
import { addSearchFilter, selectSearchFilter } from "../store/slices/searchFilterSlice";

type Path = {
  id: number;
  to: string;
  label: string;
};

const paths: Path[] = [
  {
    id: 1,
    to: "/",
    label: "Home",
  },
  {
    id: 2,
    to: "products",
    label: "Product",
  },
];

const Navbar = () => {
  const cartItems = useAppSelector(selectCartItems);
  const [cartItemCount, setCartItemCount] = useState<number>(0);

  const dispatch = useAppDispatch();
  const searchFilterValue = useAppSelector(selectSearchFilter);

  useEffect(() => {
    if (cartItems) {
      const count = cartItems.reduce((acc, val) => {
        acc += val.quantity;
        return acc;
      }, 0);
      setCartItemCount(count);
    }
  }, [cartItems]);

  function handleSearchChange(searchValue : string)
  {
      dispatch(addSearchFilter(searchValue));
      console.log(searchFilterValue);
  }

  return (
    <AppBar
      sx={{ backgroundColor: "var(--primary-color)", color: "white" }}
      position="fixed"
    >
      <Toolbar>
        <Typography
          sx={{
            flexGrow: 1,
            fontFamily: "var(--logo-fontfamily)",
            fontSize: 30,
          }}
        >
          Shopee
        </Typography>

        <TextField
           value={searchFilterValue}
           onChange={(e)=>handleSearchChange(e.target.value)}
          placeholder="Search products..."
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: "action.active" }} />
              </InputAdornment>
            ),
          }}
          sx={{
            width:"30%",
            mr:10,
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              backgroundColor: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              "& fieldset": {
                borderColor: "#ddd",
              },
              "&:hover fieldset": {
                borderColor: "primary.main",
              },
              "&.Mui-focused": {
                boxShadow: "0 0 0 3px rgba(25, 118, 210, 0.25)",
                "& fieldset": {
                  borderColor: "primary.main",
                },
              },
            },
            "& input": {
              padding: "12px 14px",
              fontSize: "1rem",
            },
          }}
        />

        {paths.map((p) => {
          return (
            <NavLink key={p.id} to={p.to}>
              {({ isActive }) => {
                return (
                  <Button
                    sx={{
                      mr: 2,
                      backgroundColor: isActive
                        ? "var(--nav-active-bgcolor)"
                        : "transparent",
                      color: isActive
                        ? "var(--nav-active-color)"
                        : "var(--nav-inactive-color)",
                    }}
                  >
                    {p.label}
                  </Button>
                );
              }}
            </NavLink>
          );
        })}

        <NavLink to="cart">
          {({ isActive }) => {
            return (
              <Button
                sx={{
                  mr: 2,
                  backgroundColor: isActive
                    ? "var(--nav-active-bgcolor)"
                    : "transparent",
                  color: isActive
                    ? "var(--nav-active-color)"
                    : "var(--nav-inactive-color)",
                }}
              >
                <Badge
                  overlap="circular"
                  invisible={cartItemCount <= 0}
                  badgeContent={cartItemCount}
                  color="error"
                  anchorOrigin={{ vertical: "top", horizontal: "right" }}
                  sx={{ mr: cartItemCount > 0 ? 0.4 : 0 }}
                >
                  {isActive ? (
                    <ShoppingCartRounded sx={{ mr: 0.5 }} />
                  ) : (
                    <ShoppingCartOutlined sx={{ mr: 0.5 }} />
                  )}
                </Badge>
                <Typography>Cart</Typography>
              </Button>
            );
          }}
        </NavLink>

        <NavLink to="profile">
          {({ isActive }) => {
            return (
              <Button
                sx={{
                  mr: 2,
                  backgroundColor: isActive
                    ? "var(--nav-active-bgcolor)"
                    : "transparent",
                  color: isActive
                    ? "var(--nav-active-color)"
                    : "var(--nav-inactive-color)",
                }}
              >
                {isActive ? (
                  <AccountCircleRounded sx={{ mr: 0.5 }} />
                ) : (
                  <AccountCircleOutlined sx={{ mr: 0.5 }} />
                )}
                <Typography>Profile</Typography>
              </Button>
            );
          }}
        </NavLink>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
