import { ExpandMore } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  MenuItem,
  Slider,
  Typography,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import {
  fetchCategories,
  selectCategories,
} from "../../store/slices/categorySlice";
import { useEffect } from "react";
import {
  addSelectedCategory,
  removeFilterCategory,
} from "../../store/slices/filterCategorySlice";
import type { Category } from "../../types/category";

type FilterProps = {
  filterCategory: Category | null;
};

const Filter = ({ filterCategory }: FilterProps) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const categories = useAppSelector(selectCategories);

  const handleCategoryClick = (category: Category | null) => {
    if (!category) {
      dispatch(removeFilterCategory());
    } else {
      dispatch(addSelectedCategory(category));
    }
  };

  const handlePriceChange = () => {
    console.log("price changed");
  };

  return (
    <Box sx={{ width: "90%" }} boxShadow={3}>
      {/* Categories */}
      <Accordion>

        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="h5">Categories</Typography>
        </AccordionSummary>

        <AccordionDetails>
          {/* "All" option */}
          <MenuItem
            selected={filterCategory === null}
            onClick={() => handleCategoryClick(null)}
          >
            <em>All</em>
          </MenuItem>

          {/* Categories */}
          {categories.map((c) => (
            <MenuItem
              key={c.slug}
              selected={filterCategory?.slug === c.slug}
              onClick={() => handleCategoryClick(c)}
            >
              {c.name}
            </MenuItem>
          ))}
        </AccordionDetails>
      </Accordion>

      {/* Price Range */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="h5">Price Range</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Slider min={100} max={10000} value={30} onChange={handlePriceChange} />
          <Typography>₹30</Typography>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default Filter;
