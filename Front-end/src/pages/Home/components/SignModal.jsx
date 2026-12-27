import axios from "axios";
import { useNavigate } from 'react-router-dom';

import { useState } from 'react';
import {
  styled,
  Dialog,
  Typography,
  TextField,
  Button,
  Box,
  IconButton,
  Stack,MenuItem
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const StyledInput = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: '50px',
    backgroundColor: '#F5F6F8',
    fontSize: '0.95rem',
    '& fieldset': {
      borderColor: 'transparent',
    },
    '&:hover fieldset': {
      borderColor: '#E2E5EA',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#9E9E9E',
      borderWidth: '1.5px',
    },
  },
  '& .MuiOutlinedInput-input': {
    padding: '13px 20px',
    color: '#333',
    '&::placeholder': {
      color: '#9CA3AF',
      opacity: 1,
    },
  },
});

const SubmitButton = styled(Button)({
  backgroundColor: '#FFAEC0', 
  color: '#33222B',
  borderRadius: '50px',
  padding: '12px 0',
  fontWeight: 700,
  fontSize: '1rem',
  textTransform: 'none',
  boxShadow: 'none',
  '&:hover': {
    backgroundColor: '#FF99B0',
    boxShadow: 'none',
  },
});

const countries = [
  'Syria',
  'Saudi Arabia',
  'United Arab Emirates',
  'Jordan',
  'Lebanon',
  'Egypt',
  'Iraq',
  'Kuwait',
  'Qatar',
];







export default function SignModal({ open, onClose, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
const [errors, setErrors] = useState({});
const navigate = useNavigate();


  //   المدخلات في كائن واحد
 const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
  });

 //  دالة موحدة لحفظ أي تغيير في الحقول تلقائياً
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

     if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };



  // دالة فحص القيود قبل الإرسال
  const validateForm = () => {
    const newErrors = {};

    //  التحقق من صيغة الإيميل الصحيحة (يجب أن يحتوي على @ ونقطة)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email (e.g. name@example.com)';
    }

    //  التحقق من طول كلمة المرور (8 أحرف على الأقل)
    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }
 //  التحقق من الحقول  في حالة إنشاء حساب جديد
    if (!isLogin) {
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      }
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      }
      if (!formData.address) {
        newErrors.address = 'Please select your country';
      }
    }
    setErrors(newErrors);
   
    return Object.keys(newErrors).length === 0;
  };



  const handleSubmit = (e) => {
    e.preventDefault();

  if (!validateForm()) {
      return;
    }


// تجهيز البيانات الجاهزة للإرسال للـ API

 const dataToSend = isLogin
      ? { email: formData.email, password: formData.password }
      : formData;

    const url = isLogin
      ? 'http://localhost:3000/api/auth/login'
      : 'http://localhost:3000/api/auth/register';



console.log(dataToSend);
axios
  .post(url, dataToSend)
  .then((response) => {
    console.log('نجح الاتصال' , response.data);
    
   //  حفظ التوكن وبيانات المستخدم الحقيقية في المتصفح
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
        }
        if (response.data.user) {
          localStorage.setItem('user', JSON.stringify(response.data.user));
        }




     //  تمرير بيانات المستخدم الحقيقية للهيدر (الاسم من قاعدة البيانات)
        if (onLoginSuccess && response.data.user) {
          onLoginSuccess(response.data.user);
        }



      handleCloseModal();

      if (response.data.user?.role === 'admin') {
  navigate('/adminlayout/adminDashboard');
 

                                    
      }



       if (response.data.user?.role === 'user') {
         navigate('/userlayout/userDashboard');

       }




  })
  
  .catch((error) => {
    console.error(error);
     alert(error.response?.data?.message || 'Wrong email or password!');
   
  })
  .finally(() => {
    console.log("Request completed finally");
  });
 
  };


const resetForm = () => {
  setFormData({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
  });
  setErrors({});
};






  const handleToggleMode = () => {
    setIsLogin(!isLogin);
   resetForm();
  };

  const handleCloseModal = () => {
  resetForm();    
  setIsLogin(true); 
  onClose();
};


  return (
    <Dialog
      open={open}
      onClose={handleCloseModal}
      fullWidth
      maxWidth="xs" 
      PaperProps={{
        sx: {
          borderRadius: '32px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.15)',
          overflow: 'hidden',
        },
      }}
    >
      {/* حاوية مخصصة تتحكم في كامل المسافات الداخلية للنافذة */}
      <Box sx={{ p: { xs: 3, sm: 2 }, position: 'relative' }}>
        
        {/* زر الإغلاق ✕ */}
        <IconButton
          onClick={handleCloseModal}
         
          size="small"
          sx={{
            position: 'absolute',
            right: 20,
            top: 20,
            color: '#9CA3AF',
            bgcolor: 'rgba(0,0,0,0.03)',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.06)' },
          }}
        >
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>

        {/* عنوان النافذة */}
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            textAlign: 'center',
            color: '#261B23',
            fontSize: '1.65rem',
            mb: 3.5,
            mt: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.2,
          }}
        >
          {isLogin ? (
            <>Welcome Back! ❤️</>
          ) : (
            <>Join L-Glow ✨</>
          )}
        </Typography>

        <form onSubmit={handleSubmit}>
          {/* هنا وضعنا px: 2 لنجبر الحقول على الدخول للداخل وترك مسافة جانبية واسعة */}
          <Stack spacing={2.2} sx={{ px: { xs: 1, sm: 2 } }}>
            {!isLogin && (
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#374151', ml: 1, mb: 0.6 }}>
                  Name
                </Typography>
                <StyledInput
                  name='name'
                  placeholder="Your beautiful name"
                  fullWidth
                  required
                  value={formData.name}
                  onChange={handleChange}
                   error={Boolean(errors.name)}
                  helperText={errors.name}
                />
              </Box>
            )}

            {/* حقل الإيميل */}
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#374151', ml: 1, mb: 0.6 }}>
                Email
              </Typography>
              <StyledInput
              name='email'
                type="email"
                placeholder="your.email@example.com"
                fullWidth
                required
                value={formData.email}
                onChange={handleChange} 
                error={Boolean(errors.email)}
                helperText={errors.email}
              />
            </Box>

            {/* حقل كلمة المرور */}
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#374151', ml: 1, mb: 0.6 }}>
                Password
              </Typography>
              <StyledInput
              name='password'
                type="password"
                placeholder="Enter your password"
                fullWidth
                required
                value={formData.password}
                onChange={handleChange}
                error={Boolean(errors.password)}
                helperText={errors.password}
              />
            </Box>

{/* الرقم  */}

{!isLogin && 
  <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#374151', ml: 1, mb: 0.6 }}>
               Phone
              </Typography>
                  <StyledInput
                  name="phone"
                  placeholder="Enter your phone"
                  fullWidth
                  value={formData.phone}
                  onChange={handleChange}
                  error={Boolean(errors.phone)}
                  helperText={errors.phone}
                />
            </Box>}
            {/* العنوان */}
            {!isLogin && (
              <Box>




   <Typography variant="body2" sx={{ fontWeight: 700, color: '#374151', ml: 1, mb: 0.6 }}>
                  Country
                </Typography>
                <StyledInput
                  select
                  name="address"
                  fullWidth
                  value={formData.address}
                  onChange={handleChange}
                  error={Boolean(errors.address)}
                  helperText={errors.address}
                  SelectProps={{
                    displayEmpty: true,


    }}
                >
                  <MenuItem value="" disabled>
                    <span style={{ color: '#9CA3AF' }}>Select your country</span>
                  </MenuItem>
                  {countries.map((country) => (
                    <MenuItem key={country} value={country}>
                      {country}
                    </MenuItem>
                  ))}
                </StyledInput>
              </Box>
            )}



            {/* زر الإرسال */}
            <SubmitButton type="submit" fullWidth sx={{ mt: 1 }}>
              {isLogin ? 'Sign In' : 'Create Account'}
            </SubmitButton>


            {/* الرابط السفلي */}
            <Box sx={{ textAlign: 'center', pt: 1, pb: 1 }}>
              <Typography
                variant="body2"
                 onClick={handleToggleMode}
                sx={{
                  color: '#FFAEC0',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                {isLogin
                  ? "Don't have an account? Sign up"
                  : 'Already have an account? Sign in'}
              </Typography>
            </Box>
          </Stack>
        </form>
      </Box>
    </Dialog>
  );
}