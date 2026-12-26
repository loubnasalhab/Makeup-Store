import mongoose from "mongoose";
const { Schema } = mongoose;

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true },
);






const productSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
 

 mainCategory: {
      type: String,
      required: true,
      enum: ["Makeup", "Skincare"], // القسم الرئيسي
    },
    SubCategory: {
      type: String,
      required: true,
       },


 colors: {
      type: [String], // خاص بمنتجات Makeup
      default: [],
    },
    skinTypes: {
      type: [String], // خاص بمنتجات Skincare
      default: [],
    },


 skinConcerns: { type: [String], default: [] },// خاص بمنتجات Skincare



    image: { type: String, required: true },

    stock: { type: Number, default: 1 }, //   هل المنتج متوفر في المخزون حالياً
    isBest: { type: Boolean, default: false }, // لوضع شارة BEST
    brand: { type: String, required: true }, // مثل Laneige, COSRX
    reviews: [reviewSchema],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true },
); // يضيف تاريخ الإنشاء والتحديث تلقائياً














// create model
const Product = mongoose.model("Product", productSchema);
// export the model
export default Product;
