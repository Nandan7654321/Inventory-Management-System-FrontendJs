import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  MenuItem,
  Stack,
  Switch,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { getErrorMessage } from "../../services/apiClient";
import { createProduct, updateProduct } from "../../services/productService";
import { validateProduct } from "../../utils/validators";

export default function ProductFormDialog({
  product,
  categories,
  onClose,
  onSaved,
}) {
  const isEdit = Boolean(product);

  // All values are kept as text, except isActive. We convert when sending.
  const [values, setValues] = useState({
    productCode: product?.productCode ?? "",
    productName: product?.productName ?? "",
    description: product?.description ?? "",
    unitPrice: product ? String(product.unitPrice) : "",
    quantity: product ? String(product.quantity) : "",
    categoryId: product ? String(product.categoryId) : "",
    isActive: product ? product.isActive : true,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    const newValues = { ...values, [name]: value };
    setValues(newValues);

    // If this field already shows an error, check it again while typing
    if (errors[name]) {
      const newErrors = validateProduct(newValues);
      setErrors({ ...errors, [name]: newErrors[name] });
    }
  }

  function handleActiveChange(event) {
    setValues({ ...values, isActive: event.target.checked });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateProduct(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      productCode: values.productCode.trim(),
      productName: values.productName.trim(),
      description: values.description.trim(),
      unitPrice: Number(values.unitPrice.trim()),
      quantity: Number(values.quantity.trim()),
      categoryId: Number(values.categoryId),
      isActive: values.isActive,
    };

    setSaving(true);
    setServerError("");
    try {
      if (isEdit) {
        await updateProduct(product.productId, payload);
      } else {
        await createProduct(payload);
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
        <DialogTitle>{isEdit ? "Edit product" : "Add product"}</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {serverError && <Alert severity="error">{serverError}</Alert>}
            {categories.length === 0 && (
              <Alert severity="warning">
                No categories exist yet. Add a category first.
              </Alert>
            )}

            <TextField
              label="Product code"
              name="productCode"
              value={values.productCode}
              onChange={handleChange}
              error={Boolean(errors.productCode)}
              helperText={errors.productCode}
              required
              autoFocus
              fullWidth
            />

            <TextField
              label="Product name"
              name="productName"
              value={values.productName}
              onChange={handleChange}
              error={Boolean(errors.productName)}
              helperText={errors.productName}
              required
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

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                label="Unit price"
                name="unitPrice"
                value={values.unitPrice}
                onChange={handleChange}
                error={Boolean(errors.unitPrice)}
                helperText={errors.unitPrice}
                slotProps={{ htmlInput: { inputMode: "decimal" } }}
                required
                fullWidth
              />
              <TextField
                label="Quantity"
                name="quantity"
                value={values.quantity}
                onChange={handleChange}
                error={Boolean(errors.quantity)}
                helperText={errors.quantity}
                slotProps={{ htmlInput: { inputMode: "numeric" } }}
                required
                fullWidth
              />
            </Stack>

            <TextField
              select
              label="Category"
              name="categoryId"
              value={values.categoryId}
              onChange={handleChange}
              error={Boolean(errors.categoryId)}
              helperText={errors.categoryId}
              required
              fullWidth
            >
              {categories.map((c) => (
                <MenuItem key={c.categoryId} value={String(c.categoryId)}>
                  {c.categoryName}
                </MenuItem>
              ))}
            </TextField>

            <FormControlLabel
              control={
                <Switch
                  checked={values.isActive}
                  onChange={handleActiveChange}
                />
              }
              label={values.isActive ? "Active" : "Inactive"}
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
