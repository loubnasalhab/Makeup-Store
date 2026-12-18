import { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Stack, Button, Alert
} from '@mui/material';

const categories = ['Lips', 'Face', 'Eyes', 'Skincare', 'Sets'];

export default function ProductFormModal({ open, onClose, onSave, initialData, errorMsg }) {
  const [formData, setFormData] = useState(initialData|| {
    name: '', brand: '', category: '', price: '', stock: '', image: '', description: ''
  });



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };




  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
    });
  };





  

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" PaperProps={{ sx: { borderRadius: '28px', p: 1 } }}>
      <DialogTitle sx={{ fontWeight: 800, color: '#2B1B24' }}>
        {initialData ? 'Edit Product ✨' : 'Add New Product 💄'}
      </DialogTitle>


      <form onSubmit={handleSubmit}>


        <DialogContent>


          <Stack spacing={2}>

            {errorMsg && <Alert severity="error">{errorMsg}</Alert>}



            <TextField name="name" label="Product Name" required fullWidth value={formData.name} onChange={handleChange} />
           
            <Stack direction="row" spacing={2}>
              <TextField name="brand" label="Brand" required fullWidth value={formData.brand} onChange={handleChange} />
              <TextField name="category" select label="Category" required fullWidth value={formData.category} onChange={handleChange}>
                {categories.map((cat) => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
              </TextField>
            </Stack>
         
            <Stack direction="row" spacing={2}>
              <TextField name="price" label="Price ($)" type="number" required fullWidth value={formData.price} onChange={handleChange} />
              <TextField name="stock" label="Stock" type="number" required fullWidth value={formData.stock} onChange={handleChange} />
            </Stack>
            <TextField name="image" label="Image URL" required fullWidth value={formData.image} onChange={handleChange} />
            <TextField name="description" label="Description" multiline rows={3} required fullWidth value={formData.description} onChange={handleChange} />
          </Stack>


        </DialogContent>







        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} sx={{ color: '#6E5D66' }}>Cancel</Button>
         
         
         
         
         
         
         
         
         
          <Button type="submit" variant="contained" sx={{ bgcolor: '#9E4466', borderRadius: '50px' }}>
            {initialData ? 'Save Changes' : 'Add Product'}
          </Button>

        </DialogActions>
      </form>
    </Dialog>
  );
}
