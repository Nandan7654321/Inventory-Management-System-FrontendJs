import {
  Alert,
  Box,
  Button,
  LinearProgress,
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { StatusBadge, StockBadge } from "../components/products/ProductBadges";
import ProductFormDialog from "../components/products/ProductFormDialog";
import SummaryCard from "../components/products/SummaryCard";
import { getErrorMessage } from "../services/apiClient";
import { getCategories } from "../services/categoryService";
import { getProducts, getProductSummary } from "../services/productService";
import { formatPrice } from "../utils/format";

export default function ProductsPage() {
  // Data from the API
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // The add / edit pop-up
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // The success message
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const [list, summaryData, categoryList] = await Promise.all([
          getProducts(),
          getProductSummary(),
          getCategories(),
        ]);
        setProducts(list.items);
        setTotalCount(list.totalCount);
        setSummary(summaryData);
        setCategories(categoryList);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reloadKey]);

  function openAdd() {
    setEditingProduct(null);
    setDialogOpen(true);
  }

  function openEdit(product) {
    setEditingProduct(product);
    setDialogOpen(true);
  }

  function handleSaved() {
    setDialogOpen(false);
    setMessage(
      editingProduct
        ? "Product updated successfully."
        : "Product added successfully.",
    );
    setReloadKey(reloadKey + 1);
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Products"
        subtitle="Manage product details, stock and availability"
        action={
          <Button variant="contained" onClick={openAdd}>
            + Add product
          </Button>
        }
      />

      {loading && <LinearProgress />}

      {error && <Alert severity="error">{error}</Alert>}

      {summary && (
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          }}
        >
          <SummaryCard label="Total products" value={summary.totalProducts} />
          <SummaryCard
            label="Active products"
            value={summary.activeProducts}
            color="success.main"
          />
          <SummaryCard
            label="Low stock (1-10)"
            value={summary.lowStockProducts}
            color="warning.main"
          />
          <SummaryCard
            label="Out of stock"
            value={summary.outOfStockProducts}
            color="error.main"
          />
        </Box>
      )}

      {!loading && !error && products.length === 0 && (
        <Alert severity="info">No products found.</Alert>
      )}

      {!error && products.length > 0 && (
        <div>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Code</TableCell>
                  <TableCell>Product</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell align="right">Unit price</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((p) => (
                  <TableRow key={p.productId}>
                    <TableCell sx={{ fontFamily: "monospace" }}>
                      {p.productCode}
                    </TableCell>
                    <TableCell>{p.productName}</TableCell>
                    <TableCell>{p.categoryName}</TableCell>
                    <TableCell align="right">
                      {formatPrice(p.unitPrice)}
                    </TableCell>
                    <TableCell>
                      <StockBadge
                        quantity={p.quantity}
                        stockStatus={p.stockStatus}
                      />
                    </TableCell>
                    <TableCell>
                      <StatusBadge isActive={p.isActive} />
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => openEdit(p)}
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
            Showing {products.length} of {totalCount} products
          </Typography>
        </div>
      )}

      {dialogOpen && (
        <ProductFormDialog
          product={editingProduct}
          categories={categories}
          onClose={() => setDialogOpen(false)}
          onSaved={handleSaved}
        />
      )}

      <Snackbar
        open={Boolean(message)}
        autoHideDuration={4000}
        onClose={() => setMessage("")}
      >
        <Alert severity="success" onClose={() => setMessage("")}>
          {message}
        </Alert>
      </Snackbar>
    </Stack>
  );
}
