import { useEffect, useState } from "react";
import {
  styled,
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Chip,
  Paper,
  Stack,
  Grid,
  useTheme,
  CircularProgress,
} from "@mui/material";

import StarIcon from "@mui/icons-material/Star";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProductCard = styled(Paper)({
  borderRadius: "24px",
  overflow: "hidden",
  backgroundColor: "#fff",
  boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  "&:hover": {
    transform: "translateY(-6px)",
    boxShadow: "0 16px 32px rgba(158, 68, 102, 0.12)",
  },
});
// const PRODUCTS_DATA = [
//   { id: 1, brand: "Laneige", name: "Lip Sleeping Mask", price: "$22", rating: 4.9, reviews: 3456, image: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&q=80&w=400" },
//   { id: 2, brand: "Beauty of Joseon", name: "Glow Deep Serum", price: "$18", rating: 4.7, reviews: 3421, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400" },
//   { id: 3, brand: "Beauty of Joseon", name: "Glow Deep Serum", price: "$18", rating: 4.7, reviews: 3421, image: "https://images.unsplash.com/photo-1608248597359-5bf681c9ff50?auto=format&fit=crop&q=80&w=400" },
//   { id: 4, brand: "COSRX", name: "Snail 96 Mucin Power Essence", price: "$24", rating: 4.8, reviews: 2847, image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400" },
// ];

export default function CuratedSection() {
  const [activeCategory, setActiveCategory] = useState("Bestsellers");

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const navigate = useNavigate();


  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products")
      .then((response) => {
        console.log(response);
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 12 }}>
        <CircularProgress sx={{ color: "#9E4466" }} />
      </Box>
    );
  }
  return (
    <Container maxWidth="lg" sx={{ mt: 14, textAlign: "center" }}>
      <Chip
        icon={
          <AutoAwesomeIcon
            sx={{
              fontSize: "15px !important",
              color: `${theme.palette.primary.main} !important`,
            }}
          />
        }
        label="Curated Collection"
        sx={{
          bgcolor: "#fff",
          color: "primary.main",
          fontWeight: 600,
          mb: 2,
          px: 1,
        }}
      />

      <Typography
        variant="h3"
        sx={{ fontWeight: 900, mb: 2, fontSize: { xs: "2rem", md: "2.8rem" } }}
      >
        Discover Your Perfect{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          L-Beauty
        </Box>{" "}
        Match
      </Typography>

      <Typography
        sx={{ color: "text.secondary", maxWidth: 600, mx: "auto", mb: 5 }}
      >
        From glass skin essentials to trending makeup, explore our carefully
        selected Korean beauty products.
      </Typography>

      {/* شريط الفئات */}
      <Box
        sx={{
          display: "inline-flex",
          bgcolor: "rgba(255, 255, 255, 0.7)",
          borderRadius: "50px",
          p: 0.6,
          mb: 6,
        }}
      >
        {[  "Makeup", "Skincare", "Bestsellers"].map((tab) => (
          <Button
            key={tab}
            onClick={() => setActiveCategory(tab)}
            sx={{
              borderRadius: "50px",
              px: 3,
              py: 0.8,
              fontSize: "0.9rem",
              fontWeight: 600,
              color: activeCategory === tab ? "#fff" : "text.secondary",
              bgcolor: activeCategory === tab ? "primary.main" : "transparent",
              "&:hover": {
                bgcolor:
                  activeCategory === tab ? "primary.dark" : "rgba(0,0,0,0.04)",
              },
            }}
          >
            {tab}
          </Button>
        ))}
      </Box>

      {/* شبكة المنتجات */}
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product._id} onClick={() => {
           navigate(`/product/${product._id}`)
          
          
          }}
                      sx={{ cursor: "pointer" }}


           
          >
            <ProductCard elevation={0}>
              <Box sx={{ position: "relative", width: "100%", height: 260 }}>
                <Box
                  component="img"
                  src={product.image}
                  alt={product.name}
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <Chip
                  icon={
                    <StarIcon
                      sx={{
                        fontSize: "13px !important",
                        color: "#fff !important",
                      }}
                    />
                  }
                  label="BEST"
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    bgcolor: "rgba(158, 68, 102, 0.85)",
                    color: "#fff",
                    fontWeight: 800,
                  }}
                />
                <IconButton
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    bgcolor: "rgba(255,255,255,0.9)",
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
                    minHeight: 48,
                  }}
                >
                  {product.name}
                </Typography>
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{ alignItems: "center", mb: 1.5 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      sx={{ color: "secondary.main", fontSize: 15 }}
                    />
                  ))}
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 700, color: "text.secondary", ml: 0.5 }}
                  >
                    {product.rating} ({product.numReviews })
                  </Typography>
                </Stack>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: "text.primary", mt: "auto" }}
                >
                  {product.price}
                </Typography>
              </Box>
            </ProductCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 6, mb: 14 }}>
        <Button
          variant="contained"
          color="primary"
          sx={{ px: 4, py: 1.2, fontWeight: 700 }}
        >
          View All Products
        </Button>
      </Box>
    </Container>
  );
}
