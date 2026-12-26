import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, IconButton, Stack, Avatar, Chip, Typography
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import { useNavigate } from 'react-router-dom';






export default function ProductsTable({ products, onEdit, onDelete }) {
  const navigate = useNavigate();
  return (
    <TableContainer component={Paper} elevation={0} sx={{ borderRadius: '24px', border: '1px solid #F5D3DB' }}>
      <Table>
        <TableHead sx={{ bgcolor: '#FDF0F3' }}>
          <TableRow>
            <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Brand</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Stock</TableCell>
            <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
          </TableRow>
        </TableHead>







        <TableBody>
          {products === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center" sx={{ py: 5, color: '#6E5D66' }}>
                No products yet. Click "Add Product" to start!
              </TableCell>
            </TableRow>
          ) : (
            products.map(
              (product) => (
              <TableRow key={product._id} hover onClick={() => {
                navigate(`/product/${product._id}`)
              }}
              sx={{ cursor: 'pointer' }}>


              
                <TableCell>
                  <Stack  Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar src={product.image} variant="rounded" sx={{ width: 48, height: 48, bgcolor: '#FDF0F3' }} />
                    <Typography fontWeight={600} color="#2B1B24">{product.name}</Typography>
                  </Stack>
                </TableCell>



                <TableCell>{product.brand}</TableCell>


                <TableCell>
                  <Chip label={product.SubCategory} size="small" sx={{ bgcolor: '#F5D3DB', color: '#9E4466', fontWeight: 700 }} />
                </TableCell>


                <TableCell sx={{ fontWeight: 700 }}>${product.price}</TableCell>
              
                <TableCell>{product.stock} pcs</TableCell>

                <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                  <IconButton color="primary" onClick={() => onEdit(product)}>
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => onDelete(product._id)}
                    >
                    <DeleteOutlineIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
