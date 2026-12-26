import {
  styled,
  Box,
  Container,
  Typography,
  Chip,
  Paper,
  Avatar,
  Stack,
  Grid,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import StarIcon from "@mui/icons-material/Star";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useEffect } from "react";
import axios from "axios";

const ReviewCard = styled(Paper)({
  borderRadius: "20px",
  padding: "24px",
  backgroundColor: "#fff",
  boxShadow: "0 6px 20px rgba(0,0,0,0.03)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  height: "100%",
});

export default function ReviewsSection() {
  const theme = useTheme();
  const [reviewsList, setReviewsList] = useState([]);
  // const [topProducts, setTopProducts] = useState([]);



  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products")
      .then((response) => {
        const allProducts = response.data.products || [];
        const extractedReviews = allProducts.flatMap((product) =>
          (product.reviews || []).map((rev) => ({
            ...rev,
            productName: product.name,
          })),
        );

        const latestReviews = extractedReviews
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 7);

        setReviewsList(latestReviews);

     
        


      })
      .catch((error) => {
        console.error("خطأ في جلب التقييمات:", error);
      });
  }, []);

  return (
    <Container maxWidth="lg" sx={{ textAlign: "center", mb: 12 }}>
      <Chip
        icon={
          <FormatQuoteIcon
            sx={{
              fontSize: "16px !important",
              color: `${theme.palette.primary.main} !important`,
            }}
          />
        }
        label="Customer Love"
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
        What Our{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          Beauty Queens
        </Box>{" "}
        Say
      </Typography>

      <Typography
        sx={{ color: "text.secondary", maxWidth: 600, mx: "auto", mb: 7 }}
      >
        Join thousands of satisfied customers who have transformed their skin
        with our authentic products.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 8 }}>
        {reviewsList.map((rev) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={rev._id}>
            <ReviewCard elevation={0}>
              <Box sx={{ textAlign: "left", mb: 3 }}>
                <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                  {/* عرض النجوم حسب تقييم الزبون الفعلي  */}
                  {[...Array(rev.rating || 5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      sx={{ color: "secondary.main", fontSize: 18 }}
                    />
                  ))}
                </Stack>
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.primary",
                    lineHeight: 1.6,
                    fontStyle: "italic",
                    mb: 2,
                  }}
                >
                  "{rev.comment}"
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "primary.main",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  {rev.productName}
                </Typography>
              </Box>

              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center", textAlign: "left" }}
              >
                <Avatar
                  sx={{
                    bgcolor: "primary.light",
                    color: "primary.main",
                    fontWeight: 700,
                    width: 36,
                    height: 36,
                  }}
                >
                  {rev.name ? rev.name.charAt(0).toUpperCase() : "U"}
                </Avatar>
                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, color: "text.primary" }}
                  >
                    {" "}
                    {rev.name}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ alignItems: "center" }}
                  >
                    <CheckCircleIcon
                      sx={{ fontSize: 13, color: "primary.main" }}
                    />
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary", fontSize: "0.7rem" }}
                    >
                      Verified Purchase
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </ReviewCard>
          </Grid>
        ))}
      </Grid>

      {/* شريط الإحصائيات السفلي */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 4, sm: 8 }}
        sx={{ justifyContent: "center", alignItems: "center" }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 900, color: "text.primary" }}
          >
            50,000+
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Happy Customers
          </Typography>
        </Box>
        <Box>
          <Stack
            direction="row"
            spacing={0.5}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="h4"
              sx={{ fontWeight: 900, color: "text.primary" }}
            >
             {  0.0}
            </Typography>
            <StarIcon sx={{ color: "secondary.main", fontSize: 28 }} />
          </Stack>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Average Rating
          </Typography>
        </Box>
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 900, color: "text.primary" }}
          >
            99%
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Would Recommend
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}
