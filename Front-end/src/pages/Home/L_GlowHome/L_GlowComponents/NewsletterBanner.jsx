import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Chip,
  Stack,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";

export default function NewsletterBanner() {
  return (
    <Box sx={{ bgcolor: "primary.main", color: "#fff", py: 10, px: 2, textAlign: "center" }}>
      <Container maxWidth="md">
        <Chip
          icon={<CardGiftcardOutlinedIcon sx={{ fontSize: "16px !important", color: "#fff !important" }} />}
          label="Exclusive Offer"
          sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "#fff", fontWeight: 700, mb: 3 }}
        />

        <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, fontSize: { xs: "2.2rem", md: "3.2rem" } }}>
          Get 15% Off Your First Order! ✨
        </Typography>

        <Typography sx={{ color: "rgba(255, 255, 255, 0.85)", maxWidth: 580, mx: "auto", mb: 5, fontSize: "0.95rem" }}>
          Join our community and be the first to discover new arrivals, exclusive deals, and K-beauty tips.
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ maxWidth: 500, mx: "auto", mb: 4, justifyContent: "center" }}>
          <TextField
            placeholder="Enter your email address"
            variant="outlined"
            size="small"
            sx={{
              bgcolor: "#fff",
              borderRadius: "50px",
              flexGrow: 1,
              "& .MuiOutlinedInput-root": { borderRadius: "50px", "& fieldset": { borderColor: "transparent" } },
            }}
          />
          <Button variant="contained" sx={{ bgcolor: "#fff", color: "primary.main", borderRadius: "50px", px: 3.5, fontWeight: 700, "&:hover": { bgcolor: "primary.light" } }}>
            Get Discount ✨
          </Button>
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 2, sm: 4 }} sx={{ color: "rgba(255, 255, 255, 0.9)", mb: 3, justifyContent: "center" }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "center" }}>
            <EmailOutlinedIcon sx={{ fontSize: 18 }} />
            <Typography variant="caption">Weekly K-beauty tips</Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "center" }}>
            <AutoAwesomeIcon sx={{ fontSize: 18 }} />
            <Typography variant="caption">Exclusive product launches</Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "center" }}>
            <CardGiftcardOutlinedIcon sx={{ fontSize: 18 }} />
            <Typography variant="caption">Special member discounts</Typography>
          </Stack>
        </Stack>

        <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "0.75rem" }}>
          By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
        </Typography>
      </Container>
    </Box>
  );
}