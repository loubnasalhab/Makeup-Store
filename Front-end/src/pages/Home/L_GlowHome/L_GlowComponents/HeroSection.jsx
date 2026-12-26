import {
  styled,
  Box,
  Container,
  Typography,
  Button,
  Chip,
  Paper,
  Avatar,
  Stack,
  useTheme,
} from "@mui/material";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import StarIcon from "@mui/icons-material/Star";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

const HeroFlex = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column-reverse",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "48px",
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
  },
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 900,
  color: theme.palette.text.primary,
  lineHeight: 1.15,
  fontSize: "2.5rem",
  marginBottom: "16px",
  [theme.breakpoints.up("md")]: {
    fontSize: "3.6rem",
  },
}));

const MainImage = styled("img")(({ theme }) => ({
  width: 280,
  height: 360,
  objectFit: "cover",
  borderRadius: "32px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  [theme.breakpoints.up("sm")]: { width: 360, height: 460 },
  [theme.breakpoints.up("md")]: { width: 400, height: 520 },
}));

const FloatingCard = styled(Paper)({
  position: "absolute",
  padding: "12px 16px",
  display: "flex",
  alignItems: "center",
  gap: "12px",
  backgroundColor: "rgba(255, 255, 255, 0.95)",
  backdropFilter: "blur(8px)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
});

export default function HeroSection() {
  const theme = useTheme();
  const [heroProducts, setHeroProducts] = useState({
    skincare: null,
    makeup: null,
  });
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products/top-rating")
      .then((res) => setHeroProducts(res.data))
      .catch((err) => console.error("Error fetching hero products:", err));
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 4, md: 8 } }}>
      <HeroFlex>
        {/* النصوص */}
        <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" } }}>
          <Chip
            icon={
              <AutoAwesomeIcon
                sx={{
                  fontSize: "16px !important",
                  color: `${theme.palette.primary.main} !important`,
                }}
              />
            }
            label="Authentic Korean Beauty"
            sx={{
              bgcolor: "#fff",
              color: "text.primary",
              fontWeight: 600,
              mb: 3,
              p: 1,
            }}
          />

          <MainTitle>
            Glow Like a <br />
            <Box component="span" sx={{ color: "primary.main" }}>
              K-Beauty Queen
            </Box>
          </MainTitle>

          <Typography
            sx={{
              color: "text.secondary",
              lineHeight: 1.7,
              maxWidth: 480,
              mb: 4,
              mx: { xs: "auto", md: 0 },
            }}
          >
            Discover the secrets of radiant skin with our curated collection of
            authentic Korean beauty products.
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            sx={{ justifyContent: { xs: "center", md: "flex-start" }, mb: 6 }}
          >
            <Button variant="contained" color="primary">
              Shop Bestsellers ✨
            </Button>
            <Button variant="outlined" color="primary">
              Discover Skincare
            </Button>
          </Stack>

          {/* الإحصائيات */}
          <Stack
            direction="row"
            spacing={5}
            sx={{ justifyContent: { xs: "center", md: "flex-start" } }}
          >
            <Box>
              <Typography
                variant="h5"
                sx={{ fontWeight: 800, color: "primary.main" }}
              >
                50K+
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Happy Customers
              </Typography>
            </Box>
            <Box>
              <Stack
                direction="row"
                sx={{ alignItems: "center" }}
                spacing={0.5}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 800, color: "secondary.main" }}
                >
                  4.8
                </Typography>
                <StarIcon sx={{ color: "secondary.main", fontSize: 20 }} />
              </Stack>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Average Rating
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{ fontWeight: 800, color: "primary.main" }}
              >
                200+
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                K-Beauty Products
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* الصورة والبطاقات */}
        <Box
          sx={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <MainImage
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600"
            alt="Model"
          />


            {heroProducts.skincare && (
              
          <FloatingCard
            sx={{ top: { xs: -10, md: 20 }, left: { xs: -10, md: -20 } }}
          >
            <Avatar sx={{ bgcolor: "primary.light", width: 32, height: 32 }} />

              <Box
                onClick={() =>
                  navigate(`/product/${heroProducts.skincare._id}`)
                }
                sx={{ cursor: "pointer" }}
              >
                <Typography fontWeight={700}>
                  {heroProducts.skincare.name}
                </Typography>
                <Typography variant="caption">
                  ★ {heroProducts.skincare.rating?.toFixed(1) || "0.0"} (
                  {heroProducts.skincare.numReviews || 0})
                </Typography>
              </Box>
               </FloatingCard>
            )}
         

            {heroProducts.makeup && (
               <FloatingCard
            sx={{ bottom: { xs: -10, md: 20 }, right: { xs: -10, md: -20 } }}
          >
            <Avatar sx={{ bgcolor: "primary.main", width: 32, height: 32 }} />
         
              <Box
                onClick={() => navigate(`/product/${heroProducts.makeup._id}`)}
                sx={{ cursor: "pointer" }}
              >
                <Typography fontWeight={700}>
                  {heroProducts.makeup.name}
                </Typography>
                <Typography variant="caption">
                  ★ {heroProducts.makeup.rating?.toFixed(1) || "0.0"} (
                  {heroProducts.makeup.numReviews || 0})
                </Typography>
              </Box>
           
          </FloatingCard>
            )}
        </Box>
      </HeroFlex>
    </Container>
  );
}
