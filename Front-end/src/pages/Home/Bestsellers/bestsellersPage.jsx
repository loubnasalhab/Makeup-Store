import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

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
  styled,CircularProgress
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import StarOutlineIcon from '@mui/icons-material/StarOutlined';
import CloseIcon from '@mui/icons-material/Close';
import axios from 'axios';


const ProductCard = styled(Paper)(({ theme }) => ({
  borderRadius: '24px',
  overflow: 'hidden',
  backgroundColor: theme.palette.background.paper,
  boxShadow: '0 8px 24px rgba(0,0,0,0.03)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: '0 16px 32px rgba(158, 68, 102, 0.12)',
  },
}));


const StatBox = styled(Paper)(({ theme }) => ({
  borderRadius: '20px',
  padding: '24px',
  backgroundColor: 'rgba(255, 255, 255, 0.75)',
  border: `1px solid ${theme.palette.primary.light}`,
  textAlign: 'center',
  flex: 1,
}));






const BestsellersPage = () => {
      const navigate = useNavigate();

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [activeTab, setActiveTab] = useState('All Bestsellers');
  const [sortBy, setSortBy] = useState('popular');


const [allproducts, setAllProducts] = useState([]);
const [Loading, setLoading] = useState(true);
const [minPrice, setMinPrice] = useState(0);
const [maxPrice, setMaxPrice] = useState(500);
const [priceRange, setPriceRange] = useState([0, 500]);



  const handleBrandToggle = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };


useEffect(() => {
  
axios.get("http://localhost:3000/api/products").then((response) => {
  
     const productsData = response.data.products || [];


        const bestsellersOnly = [...productsData]
        .sort((a, b) => b.numReviews - a.numReviews || b.rating - a.rating)
        .slice(0, 9);

      setAllProducts(bestsellersOnly);




if (bestsellersOnly.length > 0) {
  const prices = bestsellersOnly.map((p) => Number(p.price) || 0);
  const lowest = Math.min(...prices);
  const highest = Math.max(...prices);
  setMinPrice(lowest);
  setMaxPrice(highest);
  setPriceRange([lowest, highest]);
}


}).catch((error) => {
  console.log(error);
}).finally(() => {
  setLoading(false)
})

}, [])

const tabProducts = allproducts.filter(
  (prod) => activeTab === "All Bestsellers" || prod.mainCategory === activeTab
);



const dynamicBrands = [...new Set(tabProducts.map((prod) => prod.brand))];






    const filteredProducts = allproducts.filter((prod) => {
    const matchTab =
      activeTab === 'All Bestsellers' || prod.mainCategory === activeTab;
    const matchPrice =
      prod.price >= priceRange[0] && prod.price <= priceRange[1];
    const matchBrand =
      selectedBrands.length === 0 || selectedBrands.includes(prod.brand);
    return matchTab && matchPrice && matchBrand;
  }).sort((a, b) => {
    if (sortBy === 'priceLow') return a.price - b.price;
    if (sortBy === 'priceHigh') return b.price - a.price;
    return b.numReviews - a.numReviews;
  });







    // حساب عدد المنتجات ذات التقييم 4.8+ للإحصائية الأولى
  const highestRatedCount = allproducts.filter((p) => p.rating >= 4.8).length;



if(Loading){

  return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 12 }}>
        <CircularProgress sx={{ color: "#9E4466" }} />
      </Box>
    );
  
}


    return (
         <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 6 }}>
      <Container maxWidth="lg">
        {/* القسم العلوي (Header) */}
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Chip
            icon={
              <WorkspacePremiumIcon
                sx={{ fontSize: '15px !important', color: 'primary.main' }}
              />
            }
            label="Most Loved Products"
            size="small"
            sx={{
              bgcolor: 'background.paper',
              color: 'primary.main',
              fontWeight: 600,
              mb: 2,
              px: 1.5,
              border: '1px solid',
              borderColor: 'primary.light',
            }}
          />

          <Typography
            variant="h3"
            sx={{ fontWeight: 900, mb: 1.5, color: 'text.primary' }}
          >
            Bestsellers{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              Collection
            </Box>
          </Typography>

 

    <Typography
            variant="body2"
            sx={{ color: 'text.secondary', maxWidth: 560, mx: 'auto' }}
          >
            Discover the most-loved products that have won the hearts of our
            K-beauty community. These top-rated essentials are customer
            favorites for a reason.
          </Typography>
        </Box>

  <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          sx={{ mb: 6 }}
        >
          <StatBox elevation={0}>
            <StarOutlineIcon sx={{ color: 'primary.main', fontSize: 28, mb: 1 }} />
            <Typography variant="subtitle1" fontWeight={800} color="text.primary">
              Highest Rated
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" mb={1}>
              Products with 4.8+ stars
            </Typography>
            <Typography variant="h5" fontWeight={900} color="primary.main">
              {highestRatedCount}
            </Typography>
          </StatBox>

          <StatBox elevation={0}>
            <TrendingUpIcon sx={{ color: 'primary.main', fontSize: 28, mb: 1 }} />
            <Typography variant="subtitle1" fontWeight={800} color="text.primary">
              Most Popular
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" mb={1}>
              Based on reviews & ratings
            </Typography>
            <Typography variant="h5" fontWeight={900} color="primary.main">
              {allproducts.length}
            </Typography>
          </StatBox>

          <StatBox elevation={0}>
            <AutoAwesomeIcon sx={{ color: 'primary.main', fontSize: 28, mb: 1 }} />
            <Typography variant="subtitle1" fontWeight={800} color="text.primary">
              Customer Choice
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" mb={1}>
              Proven results & satisfaction
            </Typography>
            <Typography variant="h5" fontWeight={900} color="primary.main">
              99%
            </Typography>
          </StatBox>
        </Stack>

        



<Grid container spacing={4}>
          {/* العمود الأيسر: الفلاتر الجانبية */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '24px',
                border: '1px solid',
                borderColor: 'primary.light',
              }}
            >
              <Typography
                variant="subtitle1"
                fontWeight={800}
                color="text.primary"
                mb={2.5}
              >
                Filters
              </Typography>

              {/* Price Range */}
              <Box mb={3}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Typography variant="body2" fontWeight={700} color="text.primary">
                    Price Range
                  </Typography>
                  <KeyboardArrowUpIcon fontSize="small" color="action" />
                </Stack>
                <Slider
                  value={priceRange}
                  onChange={(_, newVal) => setPriceRange(newVal)}
                  min={minPrice}
                 max={maxPrice}
                  sx={{ color: 'primary.main' }}
                />
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="caption" color="text.secondary">
                    ${priceRange[0]}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ${priceRange[1]}
                  </Typography>
                </Stack>
              </Box>

              <Divider sx={{ my: 2 }} />

    

              {/* Brands */}
              <Box>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >




 <Typography variant="body2" fontWeight={700} color="text.primary">
                    Brands
                  </Typography>
                  <KeyboardArrowUpIcon fontSize="small" color="action" />
                </Stack>
                <FormGroup>
                    {dynamicBrands.length === 0 ? (
    <Typography variant="caption" color="text.secondary">
      No brands found
    </Typography>
  ) : (dynamicBrands.map((brand) => (
                    <FormControlLabel
                      key={brand}
                      control={
                        <Checkbox
                          size="small"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrandToggle(brand)}
                          sx={{
                            color: 'primary.light',
                            '&.Mui-checked': { color: 'primary.main' },
                          }}
                        />
                      }
                      label={
                        <Typography variant="caption" color="text.secondary">
                          {brand}
                        </Typography>
                      }
                    />
                  )))}
                </FormGroup>
              </Box>
            </Paper>
          </Grid>

 <Grid size={{ xs: 12, md: 9 }}>




     <Stack direction="row" spacing={1.2} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
              {[
                { label: 'All Bestsellers', icon: <WorkspacePremiumIcon sx={{ fontSize: 16 }} /> },
                { label: 'Skincare', icon: <StarOutlineIcon sx={{ fontSize: 16 }} /> },
                { label: 'Makeup', icon: <AutoAwesomeIcon sx={{ fontSize: 16 }} /> },
              ].map((tab) => (
                <Chip
                  key={tab.label}
                  icon={tab.icon}
                  label={tab.label}

onClick={() => {
  setActiveTab(tab.label);
  setSelectedBrands([]);
}}

                  




                  sx={{
                    px: 1.5,
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    bgcolor: activeTab === tab.label ? 'primary.main' : 'background.paper',
                    color: activeTab === tab.label ? '#fff' : 'text.secondary',
                    border: '1px solid',
                    borderColor: 'primary.light',
                  '& .MuiChip-icon': {
  color: activeTab === tab.label ? '#fff !important' : 'primary.main',
},
'&:hover': {
  bgcolor: activeTab === tab.label ? 'primary.dark' : 'primary.light',
},
                  }}

                />
              ))}
            </Stack>

       <Box sx={{ mb: 2.5 }}>
              <Chip
                label={`Price: $${priceRange[0]} - $${priceRange[1]}`}
                onDelete={() => setPriceRange([minPrice, maxPrice])}
                deleteIcon={<CloseIcon sx={{ fontSize: 14 }} />}
                size="small"
                sx={{
                  bgcolor: 'primary.light',
                  color: 'primary.main',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                }}
              />
            </Box>

            {/* شريط عدد المنتجات والترتيب */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              spacing={2}
              sx={{ mb: 3.5 }}
            >
              <Typography variant="body2" color="text.secondary" fontWeight={600}>
                Showing {filteredProducts.length} bestseller products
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
                    bgcolor: 'background.paper',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    minWidth: 150,
                  }}
                >
                  <MenuItem value="popular">Most Popular</MenuItem>
                  <MenuItem value="priceLow">Price: Low to High</MenuItem>
                  <MenuItem value="priceHigh">Price: High to Low</MenuItem>
                </Select>
              </Stack>
            </Stack>

  
  <Grid container spacing={3}>
              {filteredProducts.map((product, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product._id}>
                  <ProductCard
                    elevation={0}
                    onClick={() => navigate(`/product/${product._id}`)}
                  >
                    {/* منطقة الصورة والشارات */}
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        height: 240,
                        bgcolor: '#F8F6F7',
                      }}
                    >
                      <Box
                        component="img"
                        src={product.image}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='300' height='300'><rect width='100%' height='100%' fill='%23F5D3DB'/><text x='50%' y='50%' font-family='Arial' font-size='16' font-weight='bold' fill='%239E4466' text-anchor='middle' dy='.3em'>L-Glow Bestseller ✨</text></svg>";
                        }}
                        alt={product.name}
                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />

           
                                 <Chip
                        icon={
                          <StarIcon
                            sx={{ fontSize: '12px !important', color: '#fff !important' }}
                          />
                        }
                        label="BEST"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 12,
                          left: 12,
                          bgcolor: 'rgba(158, 68, 102, 0.85)',
                          color: '#fff',
                          fontWeight: 800,
                          fontSize: '0.7rem',
                        }}
                      />

                    

                     <Chip
                        label={`#${index + 1} Bestseller`}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          bgcolor: 'secondary.main',
                          color: '#fff',
                          fontWeight: 800,
                          fontSize: '0.7rem',
                        }}
                      />

                        <IconButton
                        size="small"
                        onClick={(e) => e.stopPropagation()}
                        sx={{
                          position: 'absolute',
                          top: 46,
                          right: 12,
                          bgcolor: 'rgba(255,255,255,0.9)',
                          '&:hover': { bgcolor: '#fff' },
                        }}
                      >
                        <FavoriteBorderIcon sx={{ fontSize: 18, color: 'text.primary' }} />
                      </IconButton>
                    </Box>

   <Box
                      sx={{
                        p: 2.5,
                        textAlign: 'left',
                        flexGrow: 1,
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {product.brand}
                      </Typography>

   <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 700, color: 'text.primary', mb: 1, lineHeight: 1.3 }}
                      >
                        {product.name}
                      </Typography>

                      <Stack direction="row" spacing={0.5} alignItems="center" mb={1.5}>
                        <Rating
                          value={product.rating}
                          precision={0.5}
                          size="small"
                          readOnly
                          sx={{ color: 'secondary.main' }}
                        />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                          {product.rating} ({product.numReviews})
                        </Typography>
                      </Stack>

                      <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', mt: 'auto' }}>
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


export default BestsellersPage;
