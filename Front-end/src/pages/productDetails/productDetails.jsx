import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Rating,
  TextField,
  Paper,
  Stack,
  Avatar,
  Alert,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
// import { useEffect } from 'react';
// import axios from 'axios';
// بيانات تجريبية للمنتج لتجربة التصميم
const sampleProduct = {
  _id: '1',
  name: 'Peptide Lip Tint - Ribbon',
  brand: 'Rhode',
  category: 'Lips',
  price: 18,
  stock: 12,
  rating: 4.8,
  numReviews: 2,
  image: 'https://unsplash.com',
  description:
    'A nourishing, sheer-but-buildable lip tint that hydrates and replenishes dry lips while leaving a glossy, high-shine finish.',
  reviews: [
    {
      _id: 'r1',
      name: 'Sara',
      rating: 5,
      comment: 'Super hydrating and gives the prettiest natural pink gloss!',
      createdAt: '2026-12-10',
    },
    {
      _id: 'r2',
      name: 'Lina',
      rating: 4,
      comment: 'Love the texture, not sticky at all.',
      createdAt: '2026-12-12',
    },
  ],
};


export default function ProductDetails({ onAddToCart }) {
  const navigate = useNavigate();

  const [product, setProduct] = useState(sampleProduct);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  // إضافة تقييم تجريبي محلياً في الصفحة
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    
    const newReview = {
      _id: Date.now().toString(),
      name: 'Loubna',
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };

    const updatedReviews = [newReview, ...product.reviews];
    const newAvgRating =
      updatedReviews.reduce((acc, item) => acc + item.rating, 0) /
      updatedReviews.length;

    setProduct({
      ...product,
      reviews: updatedReviews,
      numReviews: updatedReviews.length,
      rating: newAvgRating,
    });

    setReviewSuccess('Thank you! Your review has been added ✨');
    setComment('');
    setRating(5);
  };



// useEffect(
// axios.get('/api/products/:id').then(() => {
  
// }).catch((error) => {
//   console.log(error);
// }).finally(
  
// )

  // ,[])







  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 5 }}>
      <Container maxWidth="lg">
        {/* زر العودة */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ color: 'text.secondary', mb: 3 }}
        >
          Back
        </Button>

        {/* القسم العلوي: صورة وتفاصيل المنتج */}
        <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, mb: 6 }}>
          <Grid container spacing={5} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                component="img"
                src={product.image}
                alt={product.name}
                sx={{
                  width: '100%',
                  maxHeight: '450px',
                  objectFit: 'cover',
                  borderRadius: '20px',
                  bgcolor: 'background.default',
                }}
              />
            </Grid>



            <Grid size={{ xs: 12, md: 6 }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="overline" color="primary.main" fontWeight={800}>
                    {product.brand}
                  </Typography>
                  <Chip
                    label={product.category}
                    size="small"
                    sx={{ bgcolor: 'primary.light', color: 'primary.main', fontWeight: 700 }}
                  />
                </Stack>





                <Typography variant="h3" fontWeight={800} color="text.primary">
                  {product.name}
                </Typography>





                <Stack direction="row" spacing={1} alignItems="center">
                  <Rating value={product.rating} precision={0.5} readOnly />
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>
                    ({product.numReviews} Reviews)
                  </Typography>
                </Stack>









                <Typography variant="h4" fontWeight={800} color="primary.main">
                  ${product.price}
                </Typography>







                <Typography variant="body1" color="text.secondary" lineHeight={1.8}>
                  {product.description}
                </Typography>







                <Box>
                  <Chip
                    label={product.stock > 0 ? `In Stock (${product.stock} left)` : 'Out of Stock'}
                    color={product.stock > 0 ? 'success' : 'error'}
                    variant="outlined"
                    sx={{ fontWeight: 700 }}
                  />
                </Box>

                <Box sx={{ pt: 2 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<ShoppingBagOutlinedIcon />}
                    disabled={product.stock === 0}
                    onClick={() => onAddToCart && onAddToCart(product)}
                  >
                    Add to Shopping Bag
                  </Button>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Paper>








        {/* القسم السفلي: التقييمات والتعليقات */}
        <Grid container spacing={4}>
          {/* قائمة التقييمات */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="h5" fontWeight={800} color="text.primary" mb={3}>
              Customer Reviews ({product.numReviews})
            </Typography>





            <Stack spacing={2}>
              {product.reviews.map((rev) => (
                <Paper key={rev._id} elevation={0} sx={{ p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>
                        {rev.name.charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography fontWeight={700} color="text.primary">
                          {rev.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Stack>
                    <Rating value={rev.rating} size="small" readOnly />
                  </Stack>
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    {rev.comment}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </Grid>






          {/* نموذج إضافة تقييم */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper elevation={0} sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight={800} color="text.primary" mb={2}>
                Write a Review ✍️
              </Typography>

              <form onSubmit={handleReviewSubmit}>
                <Stack spacing={2.5}>
                  {reviewSuccess && <Alert severity="success">{reviewSuccess}</Alert>}

                  <Box>
                    <Typography variant="body2" fontWeight={700} mb={0.5}>
                      Your Rating
                    </Typography>
                    <Rating
                      value={rating}
                      onChange={(_, newValue) => setRating(newValue || 5)}
                      size="large"
                    />
                  </Box>

                  <TextField
                    label="Your Comment"
                    multiline
                    rows={3}
                    fullWidth
                    required
                    placeholder="Share your experience with this product..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />

                  <Button type="submit" variant="contained" color="primary" fullWidth>
                    Submit Review
                  </Button>
                </Stack>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
