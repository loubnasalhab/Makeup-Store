import Product from "../models/Product.js";
// addproduct
export const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, image, brand, stock } =
      req.body;

    if (!name || !price || !category || !brand) {
      return res.status(400).json({
        message: "Name, brand, price, and category are required!",
      });
    }

    const existingProduct = await Product.findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, "i") },
      brand: { $regex: new RegExp(`^${brand.trim()}$`, "i") },
      category: { $regex: new RegExp(`^${category.trim()}$`, "i") },
    });

    if (existingProduct) {
      return res.status(400).json({
        message: `The product (${name}) from (${brand}) in the (${category}) category already exists. You can edit it instead of adding a new one.`,

        existingProduct, // ارسل المنتج الموجود للفرونت إند إذا أردت فتح نافذة تعديله مباشرة
      });
    }

    const newProduct = await Product.create({
      name: name.trim(),
      brand: brand.trim(),
      category: category.trim(),
      price,
      stock,
      image,
      description,
    });

    res.status(201).json({
      message: "Product added successfully!",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// add add Product Review
export const addProductReview = async (req, res) => {

try {
 const {name, rating, comment}= req.body;
   if (!rating || !comment) {
      return res.status(400).json({ message: "Rating and comment are required!" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found!" });
    }



 //  منع التقييم المكرر من نفس المستخدم
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user.id.toString()
    );




    if (alreadyReviewed) {
      return res.status(400).json({ message: "You have already reviewed this product" });
    }
const review = {
      user: req.user.id,
      name: userName || "Customer",
      rating: Number(rating),
      comment,
    };
 product.reviews.push(review);
 roduct.numReviews = product.reviews.length;


   product.rating =
        product.reviews.reduce((acc, item) => item.rating + acc, 0) /
        product.reviews.length;
    await product.save();
    res.status(201).json({ message: "Review added successfully!", product });
  
} catch (error) {
 res.status(500).json({ message: error.message });
}
}





// deleteproduct
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    //  البحث عن المنتج وحذفه في خطوة واحدة
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found!" });
    }

    res.status(200).json({
      message: "Product deleted successfully!",
      deletedId: id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// updateProduct
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found!" });
    }

    res.status(200).json({
      message: "Product updated successfully!",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all product
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// get product By Id
export const getProductById = async (req, res) => {

try {
  const product = await Product.findById(req.params.id);

  if (!product){
     return res.status(404).json({ message: "Product not found!" });
   
  }

   res.status(200).json(product);
















} catch (error) {
   res.status(500).json({ message: error.message });
 
}







}


