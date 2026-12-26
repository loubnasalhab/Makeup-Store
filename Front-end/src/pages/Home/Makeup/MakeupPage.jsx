// import React from 'react';
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Chip,
  Stack,
  Slider,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Select,
  MenuItem,
  IconButton,
  Rating,
  Divider,
  styled,
  CircularProgress,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import CloseIcon from "@mui/icons-material/Close";

import { useEffect } from "react";
import axios from "axios";

const ProductCard = styled(Paper)({
  borderRadius: "24px",
  overflow: "hidden",
  backgroundColor: "#fff",
  boxShadow: "0 8px 24px rgba(0,0,0,0.03)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  cursor: "pointer",
  "&:hover": {
    transform: "translateY(-6px)",
    boxShadow: "0 16px 32px rgba(158, 68, 102, 0.12)",
  },
});



const MakeupPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
const [selectedColors, setSelectedColors] = useState([])
  const [activeTab, setActiveTab] = useState("All Products");
  const [sortBy, setSortBy] = useState("popular");
  const [loading, setLoading] = useState(true);
  const [minPrice, setMinPrice] = useState(0);
const [maxPrice, setMaxPrice] = useState(500);
const [priceRange, setPriceRange] = useState([0, 500]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products")
      .then((response) => {
        const allProducts = response.data.products || [];
        const makeupOnly = allProducts.filter(
          (item) => item.mainCategory === "Makeup",
        );

        setProducts(makeupOnly);







if (makeupOnly.length > 0) {
  const prices = makeupOnly.map((p) => Number(p.price) || 0);
  const lowest = Math.min(...prices);
  const highest = Math.max(...prices);

  setMinPrice(lowest);
  setMaxPrice(highest);
  setPriceRange([lowest, highest]);
}






        console.log(response);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const dynamicBrands = [...new Set(products.map((prod) => prod.brand))];

  const dynamicTypesList = [
    ...new Set(products.map((prod) => prod.SubCategory)),
  ];

  const dynamicTabs = ["All Products", ...dynamicTypesList];


const dynamicColors = [...new Set(products.flatMap((p) => p.colors || []))];


  const handleBrandToggle = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };
  const handleTypeToggle = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };



  const handeleColorsToggle = (color) => {
    setSelectedColors((prev) => 
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    )
   
    





  }








  const filteredProducts = products
    .filter((prod) => {
      const matchTab =
        activeTab === "All Products" || prod.SubCategory === activeTab;

      const matchPrice =
        prod.price >= priceRange[0] && prod.price <= priceRange[1];
      const matchBrand =
        selectedBrands.length === 0 || selectedBrands.includes(prod.brand);
      const matchType =
        selectedTypes.length === 0 || selectedTypes.includes(prod.SubCategory);
        const matchColor =
   selectedColors.length === 0 ||
  (prod.colors && prod.colors.some((c) => selectedColors.includes(c)));

      return matchTab && matchPrice && matchBrand && matchType && matchColor;
    })
    .sort((a, b) => {
      if (sortBy === "priceLow") return a.price - b.price;
      if (sortBy === "priceHigh") return b.price - a.price;
      return b.numReviews - a.numReviews;
    });

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 12 }}>
        <CircularProgress sx={{ color: "#9E4466" }} />
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Chip
            label="Korean Beauty Makeup"
            size="small"
            sx={{
              bgcolor: "background.paper",
              color: "primary.main",
              fontWeight: 600,
              mb: 2,
              px: 1.5,
              border: "1px solid",
              borderColor: "primary.light",
            }}
          />

          <Typography
            variant="h3"
            sx={{ fontWeight: 900, mb: 1.5, color: "text.primary" }}
          >
            Makeup{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              Collection
            </Box>
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "text.secondary", maxWidth: 520, mx: "auto", mb: 2 }}
          >
            Express your unique beauty with our curated selection of Korean
            makeup. From dewy foundations to vibrant lip tints, create your
            perfect look.
          </Typography>

          <Stack
            direction="row"
            spacing={1.5}
            justifyContent="center"
            alignItems="center"
          >
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight={600}
            >
              {filteredProducts.length} products found
            </Typography>
            <Typography variant="caption" color="text.secondary">
              •
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Trendy colors
            </Typography>
            <Typography variant="caption" color="text.secondary">
              •
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Long-lasting formulas
            </Typography>
          </Stack>
        </Box>

 <Box mb={3}>
          <Chip
            label={`Price: $${priceRange[0]} - $${priceRange[1]}`}
            onDelete={() => setPriceRange([14, 39])}
            deleteIcon={<CloseIcon sx={{ fontSize: 14 }} />}
            size="small"
            sx={{
              bgcolor: "primary.light",
              color: "primary.main",
              fontWeight: 700,
              fontSize: "0.75rem",
              mb :1
            }}
          />
        </Box>




        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Paper
              elevation={0}
              sx={{ p: 3, borderRadius: "24px", border: "1px solid #F5D3DB" }}
            >
              <Typography
                variant="subtitle1"
                fontWeight={800}
                color="text.primary"
                mb={2.5}
              >
                Filters
              </Typography>

              <Box mb={3}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                  
                >

                  <Typography
                    variant="body2"
                    fontWeight={700}
                    color="text.primary"
                  >
                    Price Range
                  </Typography>
                  <KeyboardArrowUpIcon fontSize="small" color="action" />
                </Stack>
                <Slider
                  value={priceRange}
    
                 onChange={(_, newVal) => setPriceRange(newVal)}
                 min={minPrice}
                max={maxPrice}
                  sx={{ color: "primary.main" }}
                />

                <Stack direction="row" sx={{ justifyContent: "space-between", mt: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    ${priceRange[0]}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ${priceRange[1]}
                  </Typography>
                </Stack>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box mb={3}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Typography
                    variant="body2"
                    fontWeight={700}
                    color="text.primary"
                  >
                    Brands
                  </Typography>
                  <KeyboardArrowUpIcon fontSize="small" color="action" />
                </Stack>

                <FormGroup>
                  {dynamicBrands.length === 0 ? (
                    <Typography variant="caption" color="text.secondary">
                      No makeup brands found
                    </Typography>
                  ) : (
                    dynamicBrands.map((brand) => (
                      <FormControlLabel
                        key={brand}
                        control={
                          <Checkbox
                            size="small"
                            checked={selectedBrands.includes(brand)}
                            onChange={() => handleBrandToggle(brand)}
                            sx={{
                              color: "primary.light",
                              "&.Mui-checked": { color: "primary.main" },
                            }}
                          />
                        }
                        label={
                          <Typography variant="caption" color="text.secondary">
                            {brand}
                          </Typography>
                        }
                      />
                    ))
                  )}
                </FormGroup>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box mb={3}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Typography
                    variant="body2"
                    fontWeight={700}
                    color="text.primary"
                  >
                    Product Type
                  </Typography>
                  <KeyboardArrowUpIcon fontSize="small" color="action" />
                </Stack>
                <FormGroup>







                  
                  {dynamicTypesList.length === 0 ? (
                    <Typography variant="caption" color="text.secondary">
                      No product types found
                    </Typography>
                  ) : (
                    dynamicTypesList.map((type) => (
                      <FormControlLabel
                        key={type}
                        control={
                          <Checkbox
                            size="small"
                            checked={selectedTypes.includes(type)}
                            onChange={() => handleTypeToggle(type)}
                            sx={{
                              color: "primary.light",
                              "&.Mui-checked": { color: "primary.main" },
                            }}
                          />
                        }
                        label={
                          <Typography variant="caption" color="text.secondary">
                            {type}
                          </Typography>
                        }
                      />
                    ))
                  )}
                </FormGroup>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Typography
                    variant="body2"
                    fontWeight={700}
                    color="text.primary"
                  >
                    Colors
                  </Typography>
                  <KeyboardArrowUpIcon fontSize="small" color="action" />
                </Stack>
                <FormGroup>
                
                
                
                
                
                 {dynamicColors.length === 0 ? (
    <Typography variant="caption" color="text.secondary">
      No shades available
    </Typography>
  ) : (
                
                  dynamicColors.map((color) => (
                    <FormControlLabel
                      key={color}
                      control={
                        <Checkbox
                          size="small"
                           checked={selectedColors.includes(color)}
                            onChange={() => handeleColorsToggle(color)}
                         
                          sx={{
                            color: "primary.light",
                            "&.Mui-checked": { color: "primary.main" },
                          }}
                        />
                      }
                      label={
                        <Typography variant="caption" color="text.secondary">
                          {color}
                        </Typography>
                      }
                    />
                  )))}


                </FormGroup>
              </Box>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 9 }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={2}
              
              sx={{ mb: 2.5}}
             
            >
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight={600}
              >
                Showing {filteredProducts.length} of {products.length} products
              </Typography>

              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="caption" color="text.secondary">
                  Sort by:
                </Typography>
                <Select
                  size="small"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{
                    bgcolor: "background.paper",
                    borderRadius: "12px",
                    fontSize: "0.8rem",
                    minWidth: 150,
                  }}
                >
                  <MenuItem value="popular">Most Popular</MenuItem>
                  <MenuItem value="priceLow">Price: Low to High</MenuItem>
                  <MenuItem value="priceHigh">Price: High to Low</MenuItem>
                </Select>
              </Stack>
            </Stack>
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              sx={{ mb: 2.5 }}
            >





              {dynamicTabs.map((tab) => (
                <Chip
                  key={tab}
                  label={tab}
                  onClick={() => setActiveTab(tab)}
                  sx={{
                    px: 1.2,
                    fontWeight: 600,
                    fontSize: "0.8rem",
                    
                    bgcolor:
                      activeTab === tab ? "primary.main" : "background.paper",
                    color: activeTab === tab ? "#fff" : "text.secondary",
                    border: "1px solid",
                    borderColor: "primary.light",
                    "&:hover": {
                      bgcolor:
                        activeTab === tab ? "primary.dark" : "primary.light",
                    },
                  }}
                />
              ))}

            </Stack>
            <Grid container spacing={3}>
              {filteredProducts.map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product._id}>
                  <ProductCard
                    elevation={0}
                    onClick={() => navigate(`/product/${product._id}`)}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        height: 240,
                        bgcolor: "#F8F6F7",
                      }}
                    >
                      <Box
                        component="img"
                        src={product.image}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='300'><rect width='100%' height='100%' fill='%23F5D3DB'/><text x='50%' y='50%' font-family='Arial' font-size='16' font-weight='bold' fill='%239E4466' text-anchor='middle' dy='.3em'>L-Glow Beauty ✨</text></svg>";
                        }}
                        alt={product.name}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      {product.badge && (
                        <Chip
                          icon={
                            product.badge === "BEST" ? (
                              <StarIcon
                                sx={{
                                  fontSize: "12px !important",
                                  color: "#fff !important",
                                }}
                              />
                            ) : undefined
                          }
                          label={product.badge}
                          size="small"
                          sx={{
                            position: "absolute",
                            top: 12,
                            left: 12,
                            bgcolor:
                              product.badge === "BEST"
                                ? "rgba(158, 68, 102, 0.85)"
                                : "#D48A9E",
                            color: "#fff",
                            fontWeight: 800,
                            fontSize: "0.7rem",
                          }}
                        />
                      )}
                      <IconButton
                        size="small"
                        onClick={(e) => e.stopPropagation()}
                        sx={{
                          position: "absolute",
                          top: 12,
                          right: 12,
                          bgcolor: "rgba(255,255,255,0.9)",
                          "&:hover": { bgcolor: "#fff" },
                        }}
                      >
                        <FavoriteBorderIcon
                          sx={{ fontSize: 18, color: "text.primary" }}
                        />
                      </IconButton>
                    </Box>

                    <Box
                      sx={{
                        p: 2.5,
                        textAlign: "left",
                        flexGrow: 1,
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ color: "text.secondary", fontWeight: 500 }}
                      >
                        {product.brand}
                      </Typography>

                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 700,
                          color: "text.primary",
                          mb: 1,
                          lineHeight: 1.3,
                        }}
                      >
                        {product.name}
                      </Typography>

                      <Stack
                        direction="row"
                        spacing={0.5}
                        alignItems="center"
                        mb={1.5}
                      >
                        <Rating
                          value={product.rating}
                          precision={0.5}
                          size="small"
                          readOnly
                          sx={{ color: "secondary.main" }}
                        />

                        <Typography
                          variant="caption"
                          sx={{ fontWeight: 600, color: "text.secondary" }}
                        >
                          {product.rating} ({product.numReviews})
                        </Typography>
                      </Stack>

                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          color: "text.primary",
                          mt: "auto",
                        }}
                      >
                        ${product.price}
                      </Typography>
                    </Box>
                  </ProductCard>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MakeupPage;
