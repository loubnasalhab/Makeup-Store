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

import StarIcon from "@mui/icons-material/Star";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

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

const REVIEWS_DATA = [
  { id: 1, quote: "//////" , product: "Snail 96 Mucin Power Essence", author: "Sarah " },
  { id: 2, quote: '///////', product: "Glass Skin Refining Serum", author: "Jessica " },
  { id: 3, quote: '///////', product: "Glow Deep Serum", author: "Emily " },
  { id: 4, quote: '///////////', product: "Bubble Tea Tint", author: "Mia " },
  { id: 5, quote: '///////', product: "Centella Asiatica Toner", author: "Zena" },
  { id: 6, quote: '/////', product: "Vitamin C Brightening Serum", author: "Luna " },
  { id: 6, quote: '"////', product: "Vitamin C Brightening Serum", author: "Luna " },
];

export default function ReviewsSection() {
  const theme = useTheme();

  return (
    <Container maxWidth="lg" sx={{ textAlign: "center", mb: 12 }}>
      <Chip
        icon={<FormatQuoteIcon sx={{ fontSize: "16px !important", color: `${theme.palette.primary.main} !important` }} />}
        label="Customer Love"
        sx={{ bgcolor: "#fff", color: "primary.main", fontWeight: 600, mb: 2, px: 1 }}
      />

      <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, fontSize: { xs: "2rem", md: "2.8rem" } }}>
        What Our <Box component="span" sx={{ color: "primary.main" }}>Beauty Queens</Box> Say
      </Typography>

      <Typography sx={{ color: "text.secondary", maxWidth: 600, mx: "auto", mb: 7 }}>
        Join thousands of satisfied customers who have transformed their skin with our authentic products.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 8 }}>
        {REVIEWS_DATA.map((rev) => (
          <Grid xs={12} sm={6} md={4} key={rev.id}>
            <ReviewCard elevation={0}>
              <Box sx={{ textAlign: "left", mb: 3 }}>
                <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                  {[...Array(5)].map((_, i) => (<StarIcon key={i} sx={{ color: "secondary.main", fontSize: 18 }} />))}
                </Stack>
                <Typography variant="body2" sx={{ color: "text.primary", lineHeight: 1.6, fontStyle: "italic", mb: 2 }}>
                  {rev.quote}
                </Typography>
                <Typography variant="caption" sx={{ color: "primary.main", fontWeight: 700, display: "block" }}>
                  {rev.product}
                </Typography>
              </Box>

              <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", textAlign: "left" }}>
                <Avatar sx={{ bgcolor: "primary.light", color: "primary.main", fontWeight: 700, width: 36, height: 36 }}>
                  {rev.author[0]}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "text.primary" }}>{rev.author}</Typography>
                  <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                    <CheckCircleIcon sx={{ fontSize: 13, color: "primary.main" }} />
                    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.7rem" }}>Verified Purchase</Typography>
                  </Stack>
                </Box>
              </Stack>
            </ReviewCard>
          </Grid>
        ))}
      </Grid>

      {/* شريط الإحصائيات السفلي */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 4, sm: 8 }} sx={{ justifyContent: "center", alignItems: "center" }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: "text.primary" }}>50,000+</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>Happy Customers</Typography>
        </Box>
        <Box>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", justifyContent: "center" }}>
            <Typography variant="h4" sx={{ fontWeight: 900, color: "text.primary" }}>4.9</Typography>
            <StarIcon sx={{ color: "secondary.main", fontSize: 28 }} />
          </Stack>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>Average Rating</Typography>
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: "text.primary" }}>99%</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>Would Recommend</Typography>
        </Box>
      </Stack>
    </Container>
  );
}