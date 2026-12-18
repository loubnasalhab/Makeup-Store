import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ProductsTable from "./ProductsTable";
import ProductFormModal from "./ProductFormModal";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  // إذا كان هذا المتغير يحمل منتجاً، فنحن في وضع التعديل؛ وإذا كان فارغاً (null)، نحن نضيف منتجاً جديداً
  const [editingProduct, setEditingProduct] = useState(null);

  // حفظ  (إضافة أو تعديل   )
  const handleSave = async (productData) => {
    setErrorMsg(""); // تصفير أي خطأ سابق

    // جلب التوكن المحفوظ لإثبات صلاحية الأدمن
    const token = localStorage.getItem("token");

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      // وضع الإضافة
      if (!editingProduct) {
        const response = await axios.post(
          "http://localhost:3000/api/products",
          productData,
          config,
        );
        setProducts([response.data.product, ...products]);
      } else {
        // وضع التعديل

        const response = await axios.put(
          ` http://localhost:3000/api/products/${editingProduct._id}`,
          productData,
          config,
        );
        setProducts(
          products.map((p) =>
            p._id === editingProduct._id ? response.data.product : p,
          ),
        );
      }

      setOpenModal(false); // إغلاق النافذة بعد النجاح
      setEditingProduct(null);
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message || "حدث خطأ أثناء إضافة المنتج",
      );
    }
  };

  // حذف محلي من القائمة
  const handleDelete = async (id) => {
    //  رسالة تأكيد قبل الحذف
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    const token = localStorage.getItem("token");

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      await axios.delete (`http://localhost:3000/api/products/${id}`,
      config);

      //  إزالة المنتج المحذوف من الجدول فوراً
      setProducts(products.filter((product) => product._id !== id));
    } catch (error) {
       alert(error.response?.data?.message || "حدث خطأ أثناء حذف المنتج");
    }
  };

  // جلب البيانات
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products")
      .then((response) => {
        // console.log(response);
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.error("خطأ في جلب المنتجات:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, width: "100%" }}>
      <Stack
        direction="row"
        sx={{ mb: 4, justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography variant="h4" sx={{ fontWeight: 800, color: "#2B1B24" }}>
          Products Management 💄
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditingProduct(null);
            setErrorMsg("");
            setOpenModal(true);
          }}
          sx={{ bgcolor: "#9E4466", borderRadius: "50px" }}
        >
          Add Product
        </Button>
      </Stack>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress sx={{ color: "#9E4466" }} />
        </Box>
      ) : (
        <ProductsTable
          products={products}
          onEdit={(prod) => {
            setEditingProduct(prod);
            setOpenModal(true);
          }}
          onDelete={handleDelete}
        />
      )}

      {openModal && (
        <ProductFormModal
          open={openModal}
          onClose={() => {
            setOpenModal(false);
            setEditingProduct(null);
            setErrorMsg("");
          }}
          onSave={handleSave}
          initialData={editingProduct}
          errorMsg={errorMsg}
        />
      )}
    </Box>
  );
}
