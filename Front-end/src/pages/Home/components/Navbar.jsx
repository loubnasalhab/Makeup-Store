import { useEffect, useState } from "react";
import {
  styled,
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Badge,
  Stack,
  useTheme,
  useMediaQuery,
  Menu,
  Avatar,
  MenuItem,
  Paper,
  ClickAwayListener,
} from "@mui/material";

import { useNavigate, useLocation } from "react-router-dom";

import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

import SignModal from "./SignModal";
import  { useCart } from '../../cart/usecart'

import axios from "axios";

const NavbarWrapper = styled(Box)(({ theme }) => ({
  padding: "16px 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: "1px solid rgba(0, 0, 0, 0.04)",
  [theme.breakpoints.up("md")]: {
    padding: "16px 48px",
  },
}));

const SearchInput = styled(TextField)(({ theme }) => ({
  width: 280,
  backgroundColor: "#fff",
  borderRadius: "50px",
  "& .MuiOutlinedInput-root": {
    borderRadius: "50px",
    "& fieldset": { borderColor: "transparent" },
    "&:hover fieldset": { borderColor: theme.palette.primary.light },
    "&.Mui-focused fieldset": { borderColor: theme.palette.primary.main },
  },
}));

export default function Navbar({ user, onLogout, onLoginSuccess }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [signOpen, setSignOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  // قائمة المستخدم عند تسجيل الدخول
  const [anchorEl, setAnchorEl] = useState(null);
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);


  const { totalItems, setIsCartOpen } = useCart();


  useEffect(() => {
    if (!searchQuery.trim()) {
      return;
    }

    const delayDebounce = setTimeout(() => {
      axios
        .get(
          `http://localhost:3000/api/products/search?q=${encodeURIComponent(searchQuery)}`,
        )
        .then((res) => {
          setSearchResults(res.data || []);
          setShowResults(true);
        })

        .catch((err) => console.error("Search error:", err));
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const navLinks = [
    { label: "Makeup", path: "/makeup" },
    { label: "Skincare", path: "/skincare" },
    { label: "Bestsellers", path: "/bestsellers" },
  ];

  return (
    <NavbarWrapper>
      {/* Logo */}
      <Typography
        variant="h5"
        onClick={() => navigate("/")}
        sx={{ fontWeight: 800, color: "text.primary", cursor: "pointer" }}
      >
        L-Glow <span style={{ color: theme.palette.secondary.main }}>✨</span>
      </Typography>

      {/* روابط التنقل */}
      {!isMobile && (
        <Stack direction="row" spacing={4}>
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Typography
                key={item.label}
                onClick={() => navigate(item.path)}
                sx={{
                  color: isActive ? "primary.main" : "text.primary",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: "0.95rem",
                  cursor: "pointer",
                  transition: "color 0.2s",
                  "&:hover": { color: "primary.main" },
                }}
              >
                {item.label}
              </Typography>
            );
          })}
        </Stack>
      )}

      {/* مربع البحث */}

      {!isMobile && (
        <ClickAwayListener onClickAway={() => setShowResults(false)}>
          <Box sx={{ position: "relative" }}>
            <SearchInput
              placeholder="Search L-beauty products..."
              size="small"
              value={searchQuery}
              onChange={(e) => {
                const val = e.target.value;
                setSearchQuery(val);
                if (!val.trim()) {
                  setSearchResults([]);
                  setShowResults(false);
                }
              }}
              onFocus={() => {
                if (searchQuery.trim()) setShowResults(true);
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon
                        sx={{ color: "text.secondary", fontSize: 20 }}
                      />
                    </InputAdornment>
                  ),
                },
              }}
            />

            {showResults && searchQuery.trim() !== "" && (
              <Paper
                elevation={4}
                sx={{
                  position: "absolute",
                  top: "115%",
                  left: 0,
                  right: 0,
                  minWidth: 320,
                  borderRadius: "20px",
                  overflow: "hidden",
                  zIndex: 1300,
                  border: "1px solid #F5D3DB",
                  bgcolor: "#fff",
                }}
              >
                {searchResults.length === 0 ? (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ p: 2.5, textAlign: "center" }}
                  >
                    No products found for "{searchQuery}"
                  </Typography>
                ) : (
                  searchResults.map((item) => (
                    <Stack
                      key={item._id}
                      direction="row"
                      spacing={1.5}
                      alignItems="center"
                      onClick={() => {
                        navigate(`/product/${item._id}`);
                        setSearchQuery("");
                        setShowResults(false);
                      }}
                      sx={{
                        p: 1.5,
                        cursor: "pointer",
                        borderBottom: "1px solid #FDF0F3",
                        transition: "background-color 0.2s",
                        "&:hover": { bgcolor: "#FDF0F3" },
                      }}
                    >
                      <Avatar
                        src={item.image}
                        variant="rounded"
                        sx={{ width: 44, height: 44, borderRadius: "12px" }}
                      />
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography
                          variant="body2"
                          fontWeight={700}
                          color="text.primary"
                        >
                          {item.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {item.brand}
                        </Typography>
                      </Box>
                      <Typography
                        variant="body2"
                        fontWeight={800}
                        color="primary.main"
                      >
                        ${item.price}
                      </Typography>
                    </Stack>
                  ))
                )}
              </Paper>
            )}
          </Box>
        </ClickAwayListener>
      )}

      {/* أيقونات الإجراءات */}
      <Stack direction="row" spacing={1}>
        <IconButton size="small">
          <FavoriteBorderIcon sx={{ color: "text.primary" }} />
        </IconButton>



        <IconButton size="small" onClick={() => setIsCartOpen(true)}> 
          <Badge badgeContent={totalItems} showZero color="primary">
            <ShoppingBagOutlinedIcon sx={{ color: "text.primary" }} />
          </Badge>
        </IconButton>

        {/* إذا كان المستخدم مسجل دخول تظهر صورته، وإذا لم يكن مسجل تظهر أيقونة الدخول */}
        {user ? (
          <>
            <Avatar
              onClick={handleMenuOpen}
              sx={{
                bgcolor: "primary.main",
                width: 34,
                height: 34,
                fontSize: "0.9rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {user.name ? user.name[0].toUpperCase() : "U"}
            </Avatar>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem disabled>Hello, {user.name}!</MenuItem>
              <MenuItem
                onClick={() => {
                  handleMenuClose();
                  onLogout();
                }}
              >
                Logout
              </MenuItem>
            </Menu>
          </>
        ) : (
          <IconButton size="small" onClick={() => setSignOpen(true)}>
            <PersonOutlineIcon sx={{ color: "text.primary" }} />
          </IconButton>
        )}

        {/* نافذة تسجيل الدخول المنبثقة (Popup Modal) */}
        <SignModal
          open={signOpen}
          onClose={() => setSignOpen(false)}
          onLoginSuccess={onLoginSuccess}
        />
      </Stack>
    </NavbarWrapper>
  );
}
