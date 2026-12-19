import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { getErrorMessage } from "../../services/apiClient";
import { createCategory, updateCategory } from "../../services/categoryService";
import { validateCategory } from "../../utils/validators";

export default function CategoryFormDialog({ category, onClose, onSaved }) {
  const isEdit = Boolean(category);

  const [values, setValues] = useState({
    categoryName: category?.categoryName ?? "",
    description: category?.description ?? "",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    const newValues = { ...values, [name]: value };
    setValues(newValues);

    if (errors[name]) {
      const newErrors = validateCategory(newValues);
      setErrors({ ...errors, [name]: newErrors[name] });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateCategory(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      categoryName: values.categoryName.trim(),
      description: values.description.trim(),
    };

    setSaving(true);
    setServerError("");
    try {
      if (isEdit) {
        await updateCategory(category.categoryId, payload);
      } else {
        await createCategory(payload);
      }
      onSaved();
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle>{isEdit ? "Edit category" : "Add category"}</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {serverError && <Alert severity="error">{serverError}</Alert>}

            <TextField
              label="Category name"
              name="categoryName"
              value={values.categoryName}
              onChange={handleChange}
              error={Boolean(errors.categoryName)}
              helperText={errors.categoryName}
              required
              autoFocus
              fullWidth
            />

            <TextField
              label="Description"
              name="description"
              value={values.description}
              onChange={handleChange}
              error={Boolean(errors.description)}
              helperText={errors.description}
              multiline
              rows={3}
              fullWidth
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
