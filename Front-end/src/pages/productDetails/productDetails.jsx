import { useState } from 'react';

import { useParams } from 'react-router-dom';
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
  Alert,CircularProgress
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useEffect } from 'react';
import axios from 'axios';

import { useCart } from '../cart/usecart.js';



export default function ProductDetails() {
  const navigate = useNavigate();
const { id } = useParams();
  const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');



const [reviewError, setReviewError] = useState('');
const [submittingReview, setSubmittingReview] = useState(false);

const token = localStorage.getItem('token');
const currentUser = JSON.parse(localStorage.getItem('user'));



const { addToCart } = useCart();
const [selectedOption, setSelectedOption] = useState('');



  // إضافة تقييم تجريبي محلياً في الصفحة
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
  setReviewError('');
  setReviewSuccess('');


    if (!comment.trim()) {
    setReviewError('Please write a comment before submitting.');
    return;
  }

  setSubmittingReview(true);
    
  

try {
const response = await axios.post(   `http://localhost:3000/api/products/${id}/reviews`,
  {
        rating,
        comment,
        userName: currentUser?.name }
  ,
    {   headers: {  Authorization: `Bearer ${token}`,}
      }
    )

      
      
  setProduct(response.data.product);

 setReviewSuccess('Thank you! Your review has been added ✨');
    setComment('');
    setRating(5);


  
} catch (error) {
  

 setReviewError(
      error.response?.data?.message || 'Error submitting your review.'
    );

}finally {
    setSubmittingReview(false);
}











   



  };


useEffect(() => {
  axios
.get(`http://localhost:3000/api/products/${id}`)
.then((response) => {
  


const prod = response.data;
  setProduct(prod);
  if (prod.colors?.length > 0) setSelectedOption(prod.colors[0]);
  else if (prod.skinTypes?.length > 0) setSelectedOption(prod.skinTypes[0]);






}).catch((error) => {
   console.error('خطأ في جلب تفاصيل المنتج:', error);
 
}).finally(() => {
 setLoading(false); })

}

,[id])




if (loading) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 15 }}>
      <CircularProgress color="primary" />
    </Box>
  );
}


if (!product) {
  return <Typography align="center" py={10}>Product not found</Typography>;
}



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
                    label={product.SubCategory}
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





{product.colors?.length > 0 && (
  <Box>
    <Typography variant="body2" fontWeight={700} mb={1}>
      Select Shade:
    </Typography>
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      {product.colors.map((shade) => (
        <Chip
          key={shade}
          label={shade}
          onClick={() => setSelectedOption(shade)}
          sx={{
            fontWeight: 600,
            bgcolor: selectedOption === shade ? 'primary.main' : 'background.paper',
            color: selectedOption === shade ? '#fff' : 'text.primary',
            border: '1px solid',
            borderColor: 'primary.light',
          }}
        />
      ))}
    </Stack>
  </Box>
)}






{product.skinTypes?.length > 0 && (
  <Box>
    <Typography variant="body2" fontWeight={700} mb={1}>
      Select Skin Type:
    </Typography>
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      {product.skinTypes.map((type) => (
        <Chip
          key={type}
          label={type}
          onClick={() => setSelectedOption(type)}
          sx={{
            fontWeight: 600,
            bgcolor: selectedOption === type ? 'primary.main' : 'background.paper',
            color: selectedOption === type ? '#fff' : 'text.primary',
            border: '1px solid',
            borderColor: 'primary.light',
          }}
        />
      ))}
    </Stack>
  </Box>
)}







                <Box sx={{ pt: 2 }}>

                  
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<ShoppingBagOutlinedIcon />}
                    disabled={product.stock === 0}
                     onClick={() => addToCart(product, 1, selectedOption)}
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

{!token ? (
    <Alert severity="info" sx={{ borderRadius: '16px' }}>
      Please sign in to your account to share your review.
    </Alert>
  ) : (



              <form onSubmit={handleReviewSubmit}>
                <Stack spacing={2.5}>
                  {reviewError && <Alert severity="error">{reviewError}</Alert>}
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
                   {submittingReview ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </Stack>
              </form>
              
            )}
  
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
