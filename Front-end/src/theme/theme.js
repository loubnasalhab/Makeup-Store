import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#9E4466',       // اللون الوردي الأساسي للموقع
      dark: '#863654',       // لون التمرير (Hover)
      light: '#F5D3DB',      // الوردي الفاتح جداً
      contrastText: '#fff',  // لون النص فوق اللون الأساسي (أبيض)
    },
    secondary: {
      main: '#FFB800',       // لون النجوم والتقييمات (ذهبي)
    },
    text: {
      primary: '#2B1B24',    // لون النصوص الداكنة
      secondary: '#6E5D66',  // لون النصوص الفرعية
    },
    background: {
      default: '#FDF0F3',
      paper: '#ffffff',
    },
       sidebar: {
      bg: '#ffffff',
      itemActiveBg: '#F5D3DB',     // خلفية العنصر النشط (وردي فاتح)
      itemActiveText: '#9E4466',   // لون نص العنصر النشط (وردي داكن)
      itemHoverBg: '#FDF0F3',      // خلفية التمرير بالماوس
    },
  },
  typography: {
    fontFamily: '"Poppins", "Cairo", sans-serif', // خط الموقع
    button: {
      textTransform: 'none', // يلغي جعل نصوص الأزرار كابيتال إجبارياً
      fontWeight: 600,
    },
  },
  components: {
    // تعديل عام: جعل جميع أزرار الموقع دائرية (Pill-shaped) تلقائياً!
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '50px',
          padding: '10px 28px',
        },
      },
    },
    // تعديل عام: حواف البطاقات
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
        },
      },
    },
  },
});

export default theme;