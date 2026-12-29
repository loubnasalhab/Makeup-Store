import express from 'express';
const router = express.Router();
import {verifyAdmin,  verifyUser } from "../middleware/authMiddleware.js";
import {getAllProducts, addProduct, updateProduct, deleteProduct, getProductById, addProductReview, getTopRatingProducts ,getAllBrands, getSubCategory, searchProducts} from '../controllers/productController.js'

// get req
router.get('/', getAllProducts);

router.get("/brands", getAllBrands);
router.get("/sub-category", getSubCategory);

router.get("/top-rating", getTopRatingProducts);
router.get("/search", searchProducts);
router.get('/:id',getProductById);
  


// post req
router.post('/', verifyAdmin, addProduct);
router.post('/:id/reviews', verifyUser, addProductReview)


// put req
router.put('/:id', verifyAdmin, updateProduct)


// delete req
router.delete('/:id', verifyAdmin, deleteProduct);





export default router;









