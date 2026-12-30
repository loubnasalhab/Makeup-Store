import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Stack,
  Button,
  Divider,
  Avatar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useCart } from "./usecart";
import { useNavigate } from "react-router-dom";
export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
    subtotal,
    totalItems,
  } = useCart();


  const navigate = useNavigate();


  
   return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 400 },
          borderRadius: { xs: 0, sm: "28px 0 0 28px" },
          p: 3,
          bgcolor: "#FFF9FA",
        },
      }}
    >
      {/* الهيدر */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Stack direction="row" spacing={1} alignItems="center">
          <ShoppingBagOutlinedIcon sx={{ color: "primary.main" }} />
          <Typography variant="h6" fontWeight={800} color="text.primary">
            Shopping Bag ({totalItems})
          </Typography>
        </Stack>
        <IconButton onClick={() => setIsCartOpen(false)}>
          <CloseIcon />
        </IconButton>
      </Stack>

   
      <Divider sx={{ mb: 2 }} />
      
   {cartItems.length === 0 ? (
        <Box sx={{ textAlign: "center", my: "auto", py: 6 }}>
          <ShoppingBagOutlinedIcon sx={{ fontSize: 60, color: "primary.light", mb: 2 }} />
          <Typography variant="h6" fontWeight={700} color="text.primary" mb={1}>
            Your bag is empty
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Discover our L-beauty essentials and fill your bag!
          </Typography>
          <Button
            variant="contained"
            onClick={() => {
              setIsCartOpen(false);
              navigate("/makeup");
            }}
          >
            Start Shopping ✨
          </Button>
        </Box>
      ) : (
        <>
          <Stack spacing={2} sx={{ flexGrow: 1, overflowY: "auto", pr: 0.5 }}>
            {cartItems.map((item) => (
              <Box
                key={`${item._id}-${item.selectedOption}`}
                sx={{
                  p: 1.5,
                  bgcolor: "#fff",
                  borderRadius: "18px",
                  border: "1px solid #F5D3DB",
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar
                    src={item.image}
                    variant="rounded"
                    sx={{ width: 64, height: 64, borderRadius: "14px" }}
                  />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="subtitle2" fontWeight={700} lineHeight={1.2}>
                      {item.name}
                    </Typography>
                    {item.selectedOption && (
                      <Typography variant="caption" color="primary.main" display="block">
                        Option: {item.selectedOption}
                      </Typography>
                    )}
                    <Typography variant="body2" fontWeight={800} color="primary.main" mt={0.5}>
                      ${(item.price * item.qty).toFixed(2)}
                    </Typography>
                  </Box>

                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => removeFromCart(item._id, item.selectedOption)}
                  >
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Stack>

          

                {/* أزرار الكمية */}
                <Stack direction="row" justifyContent="flex-end" alignItems="center" spacing={1} mt={1}>
                  <IconButton
                    size="small"
                    onClick={() => updateQty(item._id, item.selectedOption, item.qty - 1)}
                    sx={{ bgcolor: "background.default", width: 26, height: 26 }}
                  >
                    <RemoveIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                  <Typography variant="body2" fontWeight={700}>
                    {item.qty}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => updateQty(item._id, item.selectedOption, item.qty + 1)}
                    sx={{ bgcolor: "background.default", width: 26, height: 26 }}
                  >
                    <AddIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </Stack>
              </Box>
            ))}
          </Stack>

          {/* ملخص السعر وزر الدفع */}
          <Box sx={{ pt: 2, mt: 2, borderTop: "1px solid #F5D3DB" }}>
            <Stack direction="row" justifyContent="space-between" mb={2}>
              <Typography variant="subtitle1" fontWeight={700}>
                Subtotal
              </Typography>
              <Typography variant="h6" fontWeight={900} color="primary.main">
                ${subtotal.toFixed(2)}
              </Typography>
            </Stack>
            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={() => {
                setIsCartOpen(false);
                navigate("/checkout");
              }}
            >
              Proceed to Checkout ✨
            </Button>
          </Box>
        </>
      )}
    </Drawer>
  );
}