import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";
import { formatDate, formatPrice } from "../../utils/format";
import { StatusBadge, StockBadge } from "./ProductBadges";

function Detail({ label, children }) {
  return (
    <div>
      <Typography variant="caption" sx={{ color: "text.secondary" }}>
        {label}
      </Typography>
      <Typography component="div">{children}</Typography>
    </div>
  );
}

export default function ProductViewDialog({ product, onClose }) {
  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{product.productName}</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Detail label="Product code">{product.productCode}</Detail>
          <Detail label="Category">{product.categoryName}</Detail>
          <Detail label="Description">{product.description || "-"}</Detail>
          <Detail label="Unit price">{formatPrice(product.unitPrice)}</Detail>
          <Detail label="Stock">
            <StockBadge
              quantity={product.quantity}
              stockStatus={product.stockStatus}
            />
          </Detail>
          <Detail label="Status">
            <StatusBadge isActive={product.isActive} />
          </Detail>
          <Detail label="Created">{formatDate(product.createdAt)}</Detail>
          <Detail label="Last updated">{formatDate(product.updatedAt)}</Detail>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
