import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  LinearProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import PageHeader from "../components/PageHeader";
import SummaryCard from "../components/products/SummaryCard";
import { StatusBadge, StockBadge } from "../components/products/ProductBadges";
import { getProducts, getProductSummary } from "../services/productService";
import { getErrorMessage } from "../services/apiClient";
import { formatPrice } from "../utils/format";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [list, summaryData] = await Promise.all([
          getProducts(),
          getProductSummary(),
        ]);
        setProducts(list.items);
        setTotalCount(list.totalCount);
        setSummary(summaryData);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Products"
        subtitle="Manage product details, stock and availability"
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
    </Stack>
  );
}
