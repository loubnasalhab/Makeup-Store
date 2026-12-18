import {useState} from 'react';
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
  MenuItem
} from '@mui/material';

import { useNavigate, useLocation } from 'react-router-dom';


import SearchIcon from '@mui/icons-material/Search';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

import SignModal from './SignModal';

const NavbarWrapper = styled(Box)(({ theme }) => ({
  padding: '16px 24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderBottom: '1px solid rgba(0, 0, 0, 0.04)',
  [theme.breakpoints.up('md')]: {
    padding: '16px 48px',
  },
}));



const SearchInput = styled(TextField)(({ theme }) => ({
  width: 280,
  backgroundColor: '#fff',
  borderRadius: '50px',
  '& .MuiOutlinedInput-root': {
    borderRadius: '50px',
    '& fieldset': { borderColor: 'transparent' },
    '&:hover fieldset': { borderColor: theme.palette.primary.light },
    '&.Mui-focused fieldset': { borderColor: theme.palette.primary.main },
  },
}));





export default function Navbar({ user, onLogout, onLoginSuccess }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

 const [signOpen, setSignOpen] = useState(false);



  const navigate = useNavigate();
  const location = useLocation();
    // قائمة المستخدم عند تسجيل الدخول
  const [anchorEl, setAnchorEl] = useState(null);
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);



  const navLinks = [
    { label: 'Makeup', path: '/makeup' },
    { label: 'Skincare', path: '/skincare' },
    { label: 'Bestsellers', path: '/bestsellers' },
  ];


  return (
    <NavbarWrapper>
      {/* Logo */}
      <Typography
        variant="h5"
         onClick={() => navigate('/')}
        sx={{ fontWeight: 800, color: 'text.primary', cursor: 'pointer' }}
      >
        L-Glow <span style={{ color: theme.palette.secondary.main }}>✨</span>
      </Typography>

      {/* روابط التنقل */}
      {!isMobile && (
           <Stack direction="row" spacing={4}>
            {navLinks.map ((item) => {
      const isActive = location.pathname === item.path;
      return (
        <Typography
          key={item.label}
          onClick={() => navigate(item.path)}
          sx={{
            color: isActive ? 'primary.main' : 'text.primary',
            fontWeight: isActive ? 700 : 500,
            fontSize: '0.95rem',
            cursor: 'pointer',
            transition: 'color 0.2s',
            '&:hover': { color: 'primary.main' },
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
        <SearchInput
          placeholder="Search K-beauty products..."
          size="small"
         slotProps={{
  input: {
    startAdornment: (
      <InputAdornment position="start">
        <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
      </InputAdornment>
    ),
  },
}}
        />
      )}

      {/* أيقونات الإجراءات */}
      <Stack direction="row" spacing={1}>
        <IconButton size="small">
          <FavoriteBorderIcon sx={{ color: 'text.primary' }} />
        </IconButton>

      
        <IconButton size="small">
         <Badge badgeContent={0} showZero color="primary">
            <ShoppingBagOutlinedIcon sx={{ color: 'text.primary' }} />
          </Badge>
        </IconButton>






  {/* إذا كان المستخدم مسجل دخول تظهر صورته، وإذا لم يكن مسجل تظهر أيقونة الدخول */}
          {user ? (
            <>
              <Avatar
                onClick={handleMenuOpen}
                sx={{
                  bgcolor: 'primary.main',
                  width: 34,
                  height: 34,
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {user.name ? user.name[0].toUpperCase() : 'U'}
              </Avatar>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem disabled>Hello, {user.name}!</MenuItem>
                <MenuItem onClick={() => { handleMenuClose(); onLogout(); }}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <IconButton size="small" onClick={() => setSignOpen(true)}>
              <PersonOutlineIcon sx={{ color: 'text.primary' }} />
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

