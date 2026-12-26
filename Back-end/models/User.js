import mongoose from 'mongoose';
const {Schema} = mongoose;


const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'يرجى إدخال الاسم'],
      trim: true, 
    },
    email: {
      type: String,
      required: [true, 'يرجى إدخال البريد الإلكتروني'],
      unique: true, // يمنع تكرار الحسابات بنفس البريد الإلكتروني
      lowercase: true, 
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'يرجى إدخال كلمة المرور'],
      minlength: [6, 'يجب ألا تقل كلمة المرور عن 6 خانات'],
      select: false, 
    },
    role: {
      type: String,
      enum: ['user', 'admin'], // إما مشتري عادي أو مدير المتجر
      default: 'user', // الحساب الجديد يكون مستخدم عادي تلقائياً
    },
    phone: {
      type: String,
      default: '', // مطلوب لاحقاً لشركة الشحن عند توصيل المكياج
    },
    address: {
      type: String,
      default: '', // عنوان التوصيل الافتراضي
    },
  },
  {
    timestamps: true, 
  }
);

 
// create model
 const User = mongoose.model('User', userSchema);
 // export the model
 export default User; 
 