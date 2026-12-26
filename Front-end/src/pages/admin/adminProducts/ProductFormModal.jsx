import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Stack,
  Button,
  Alert,
  Autocomplete,
} from "@mui/material";
import axios from 'axios';
import {useEffect} from 'react';

const subCategories = {
  Makeup: ["Lips", "Face", "Eyes", "Sets"],
  Skincare: ["Serum", "Cleanser", "Moisturizer", "Sets"],
};

export default function ProductFormModal({
  open,
  onClose,
  onSave,
  initialData,
  errorMsg,
}) {
  const [formData, setFormData] = useState(
    initialData || {
      name: "",
      brand: "",
      SubCategory: "",
      price: "",
      stock: "",
      image: "",
      description: "",
      mainCategory: "",

    },
  );


  const [brandsList, setBrandsList] = useState([]);
  const [subCatList, setSubCatList] = useState([]);



useEffect(() => {
    if (open) {
      axios
        .get("http://localhost:3000/api/products/brands")

        .then((res) => setBrandsList(res.data || []))
        .catch((err) => console.error("Error fetching brands:", err));



          axios.get("http://localhost:3000/api/products/sub-category")
      .then((res) => setSubCatList(res.data || []))
      .catch((err) => console.error(err));
  }

    

  }, [open]);








  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      brand: formData.brand.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock),
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: "28px", p: 1 } }}
    >
      <DialogTitle sx={{ fontWeight: 800, color: "#2B1B24" }}>
        {initialData ? "Edit Product ✨" : "Add New Product 💄"}
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2}>
            {errorMsg && <Alert severity="error">{errorMsg}</Alert>}
            <TextField
              name="name"
              label="Product Name"
              required
              fullWidth
              value={formData.name}
              onChange={handleChange}
            />








  <Autocomplete
              freeSolo
              options={brandsList}
              value={formData.brand}
              onChange={(_, newValue) => {
                setFormData({ ...formData, brand: newValue || "" });
              }}
              onInputChange={(_, newInputValue) => {
                setFormData({ ...formData, brand: newInputValue });
              }}

              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Brand (Select or type new)"
                  required
                  fullWidth
                />
              )}
            />



            <Stack direction="row" spacing={2}>
              <TextField
                name="mainCategory"
                select
                label="Main Department"
                required
                fullWidth
                value={formData.mainCategory || ""}
                onChange={(e) => {
                   setFormData({
                    ...formData,
                    mainCategory: e.target.value,
                    SubCategory: "",
                  });
                }}
              >
                <MenuItem value="Makeup">Makeup</MenuItem>
                <MenuItem value="Skincare">Skincare</MenuItem>
              </TextField>





<Autocomplete
  freeSolo
  fullWidth
  disabled={!formData.mainCategory}
  options={[
    ...new Set([
      ...(subCategories[formData.mainCategory] || []),
      ...subCatList,
    ]),
  ]}
  
  value={formData.SubCategory || ""}
  onChange={(_, newValue) => {
    setFormData({ ...formData, SubCategory: newValue || "" });
  }}



onInputChange={(_, newInputValue) => {
    setFormData({ ...formData, SubCategory: newInputValue });
  }}
  renderInput={(params) => (
    <TextField
      {...params}
      label="Sub-Category (Select or type)"
      required
      fullWidth
    />
  )}
/>


            </Stack>

















{formData.mainCategory === "Makeup" && (
  <Autocomplete
    multiple
    freeSolo
    options={["Berry", "Grapefruit", "Apple Lime", "Vanilla", "Fair", "Light", "Medium"]}
    value={formData.colors || []}
    onChange={(_, newValue) => {
      setFormData({ ...formData, colors: newValue });
    }}
    renderInput={(params) => (
      <TextField
        {...params}
        label="Available Shades / Colors"
                placeholder="Select or type shades..."
      />
    )}
  />
)}







{formData.mainCategory === "Skincare" && (
  <>
  <Autocomplete
    multiple
    freeSolo
    options={["Normal", "Dry", "Oily", "Combination", "Sensitive", "Mature", "All"]}
    value={formData.skinTypes || []}
    onChange={(_, newValue) => {
      setFormData({ ...formData, skinTypes: newValue });
    }}
    renderInput={(params) => (
      <TextField
        {...params}
        label="Suitable Skin Types"
        placeholder="Select or type skin types..."
      />
    )}
  />



    <Autocomplete
      multiple
      freeSolo
      options={["Dullness", "Brightening", "Anti-Aging", "Acne Scars", "Hydration", "Sensitivity", "Redness"]}
      value={formData.skinConcerns || []}
      onChange={(_, newValue) => setFormData({ ...formData, skinConcerns: newValue })}
      renderInput={(params) => (
        <TextField {...params} label="Skin Concerns" placeholder="Select or type..." />
      )}
    />
</>
)}








            <Stack direction="row" spacing={2}>
              <TextField
                name="price"
                label="Price ($)"
                type="number"
                required
                fullWidth
                value={formData.price}
                onChange={handleChange}
              />

              <TextField
                name="stock"
                label="Stock"
                type="number"
                required
                fullWidth
                value={formData.stock}
                onChange={handleChange}
              />
            </Stack>

            <TextField
              name="image"
              label="Image URL"
              required
              fullWidth
              value={formData.image}
              onChange={handleChange}
            />

            <TextField
              name="description"
              label="Description"
              multiline
              rows={3}
              required
              fullWidth
              value={formData.description}
              onChange={handleChange}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} sx={{ color: "#6E5D66" }}>
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            sx={{ bgcolor: "#9E4466", borderRadius: "50px" }}
          >
            {initialData ? "Save Changes" : "Add Product"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
