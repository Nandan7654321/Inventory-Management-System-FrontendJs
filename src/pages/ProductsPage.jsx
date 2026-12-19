import {
  Alert,
  Box,
  Button,
  LinearProgress,
  Paper,
  Snackbar,
  Stack,
  TablePagination,
} from "@mui/material";
import { useEffect, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import PageHeader from "../components/PageHeader";
import ProductFilters from "../components/products/ProductFilters";
import ProductFormDialog from "../components/products/ProductFormDialog";
import ProductTable from "../components/products/ProductTable";
import ProductViewDialog from "../components/products/ProductViewDialog";
import SummaryCard from "../components/products/SummaryCard";
import useDebounce from "../hooks/useDebounce";
import { getErrorMessage } from "../services/apiClient";
import { getCategories } from "../services/categoryService";
import {
  deleteProduct,
  getProducts,
  getProductSummary,
} from "../services/productService";

const defaultQuery = {
  search: "",
  categoryId: "",
  status: "",
  stock: "",
  sortBy: "name",
  sortDir: "asc",
  page: 1,
  pageSize: 10,
};

export default function ProductsPage() {
  // Everything the list depends on
  const [query, setQuery] = useState(defaultQuery);
  const debouncedSearch = useDebounce(query.search, 300);

  // Data from the API
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Pop-ups
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // The success message
  const [message, setMessage] = useState("");

  // Load 1: the four cards and the category list (not affected by filters)
  useEffect(() => {
    async function loadSide() {
      try {
        const [summaryData, categoryList] = await Promise.all([
          getProductSummary(),
          getCategories(),
        ]);
        setSummary(summaryData);
        setCategories(categoryList);
      } catch (err) {
        setError(getErrorMessage(err));
      }
    }
    loadSide();
  }, [reloadKey]);

  // Load 2: the product list (runs again whenever the query changes)
  useEffect(() => {
    let ignore = false;

    async function loadList() {
      setLoading(true);
      setError("");
      try {
        const list = await getProducts({
          search: debouncedSearch.trim() || undefined,
          categoryId: query.categoryId || undefined,
          isActive: query.status || undefined,
          stock: query.stock || undefined,
          sortBy: query.sortBy,
          sortDir: query.sortDir,
          page: query.page,
          pageSize: query.pageSize,
        });
        if (ignore) return;

        // The page we asked for no longer exists (for example after a delete)
        if (list.items.length === 0 && list.totalCount > 0 && query.page > 1) {
          setQuery((q) => ({ ...q, page: list.totalPages }));
          return;
        }

        setProducts(list.items);
        setTotalCount(list.totalCount);
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadList();
    return () => {
      ignore = true;
    };
  }, [
    debouncedSearch,
    query.categoryId,
    query.status,
    query.stock,
    query.sortBy,
    query.sortDir,
    query.page,
    query.pageSize,
    reloadKey,
  ]);

  // Filters, sorting, paging
  function changeFilter(name, value) {
    setQuery({ ...query, [name]: value, page: 1 });
  }

  function clearFilters() {
    setQuery({
      ...defaultQuery,
      sortBy: query.sortBy,
      sortDir: query.sortDir,
      pageSize: query.pageSize,
    });
  }

  function changeSort(column) {
    if (query.sortBy === column) {
      setQuery({
        ...query,
        sortDir: query.sortDir === "asc" ? "desc" : "asc",
        page: 1,
      });
    } else {
      setQuery({ ...query, sortBy: column, sortDir: "asc", page: 1 });
    }
  }

  function changePage(event, newPage) {
    setQuery({ ...query, page: newPage + 1 });
  }

  function changePageSize(event) {
    setQuery({ ...query, pageSize: Number(event.target.value), page: 1 });
  }

  // Add and edit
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

  // Delete
  function openDelete(product) {
    setDeleteError("");
    setDeletingProduct(product);
  }

  async function handleDelete() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteProduct(deletingProduct.productId);
      setDeletingProduct(null);
      setMessage("Product deleted successfully.");
      setReloadKey(reloadKey + 1);
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  }

  const hasFilters =
    query.search !== "" ||
    query.categoryId !== "" ||
    query.status !== "" ||
    query.stock !== "";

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

      <ProductFilters
        query={query}
        categories={categories}
        onChange={changeFilter}
        onClear={clearFilters}
      />

      {loading && <LinearProgress />}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && products.length === 0 && (
        <Alert severity="info">
          {hasFilters
            ? "No products match your filters."
            : "No products found."}
        </Alert>
      )}

      {!error && products.length > 0 && (
        <Paper variant="outlined">
          <ProductTable
            products={products}
            sortBy={query.sortBy}
            sortDir={query.sortDir}
            onSort={changeSort}
            onView={setViewingProduct}
            onEdit={openEdit}
            onDelete={openDelete}
          />
          <TablePagination
            component="div"
            count={totalCount}
            page={query.page - 1}
            rowsPerPage={query.pageSize}
            rowsPerPageOptions={[5, 10, 25, 50]}
            onPageChange={changePage}
            onRowsPerPageChange={changePageSize}
          />
        </Paper>
      )}

      {dialogOpen && (
        <ProductFormDialog
          product={editingProduct}
          categories={categories}
          onClose={() => setDialogOpen(false)}
          onSaved={handleSaved}
        />
      )}

      {viewingProduct && (
        <ProductViewDialog
          product={viewingProduct}
          onClose={() => setViewingProduct(null)}
        />
      )}

      {deletingProduct && (
        <ConfirmDialog
          title="Delete product"
          message={`Are you sure you want to delete "${deletingProduct.productName}" (${deletingProduct.productCode})? This cannot be undone.`}
          confirmText="Delete"
          busy={deleting}
          error={deleteError}
          onConfirm={handleDelete}
          onCancel={() => setDeletingProduct(null)}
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
