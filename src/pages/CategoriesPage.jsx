import {
  Alert,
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
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import PageHeader from "../components/PageHeader";
import CategoryFormDialog from "../components/categories/CategoryFormDialog";
import { getErrorMessage } from "../services/apiClient";
import { deleteCategory, getCategories } from "../services/categoryService";

export default function CategoriesPage() {
  // The list and how it is loaded
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // The add / edit pop-up
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // The delete pop-up
  const [deletingCategory, setDeletingCategory] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // The success message
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getCategories(search.trim());
        setCategories(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, reloadKey]);

  function openAdd() {
    setEditingCategory(null);
    setDialogOpen(true);
  }

  function openEdit(category) {
    setEditingCategory(category);
    setDialogOpen(true);
  }

  function handleSaved() {
    setDialogOpen(false);
    setMessage(
      editingCategory
        ? "Category updated successfully."
        : "Category added successfully.",
    );
    setReloadKey(reloadKey + 1);
  }

  function openDelete(category) {
    setDeleteError("");
    setDeletingCategory(category);
  }

  async function handleDelete() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteCategory(deletingCategory.categoryId);
      setDeletingCategory(null);
      setMessage("Category deleted successfully.");
      setReloadKey(reloadKey + 1);
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Categories"
        subtitle="Manage product categories"
        action={
          <Button variant="contained" onClick={openAdd}>
            + Add category
          </Button>
        }
      />

      <TextField
        label="Search category name"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        sx={{ maxWidth: 400 }}
      />

      {loading && <LinearProgress />}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && categories.length === 0 && (
        <Alert severity="info">
          {search ? "No categories match your search." : "No categories found."}
        </Alert>
      )}

      {!error && categories.length > 0 && (
        <div>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Products</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categories.map((c) => (
                  <TableRow key={c.categoryId}>
                    <TableCell>{c.categoryName}</TableCell>
                    <TableCell>{c.description ?? "-"}</TableCell>
                    <TableCell>{c.productCount}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => openEdit(c)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          color="error"
                          onClick={() => openDelete(c)}
                        >
                          Delete
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
            {categories.length}{" "}
            {categories.length === 1 ? "category" : "categories"}
          </Typography>
        </div>
      )}

      {dialogOpen && (
        <CategoryFormDialog
          category={editingCategory}
          onClose={() => setDialogOpen(false)}
          onSaved={handleSaved}
        />
      )}

      {deletingCategory && (
        <ConfirmDialog
          title="Delete category"
          message={`Are you sure you want to delete "${deletingCategory.categoryName}"? This cannot be undone.`}
          confirmText="Delete"
          busy={deleting}
          error={deleteError}
          onConfirm={handleDelete}
          onCancel={() => setDeletingCategory(null)}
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
