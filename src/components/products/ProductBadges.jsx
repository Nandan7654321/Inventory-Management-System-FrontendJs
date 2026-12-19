import { Chip } from "@mui/material";

const stockInfo = {
  Normal: { text: "Normal", color: "success" },
  Low: { text: "Low", color: "warning" },
  OutOfStock: { text: "Out of stock", color: "error" },
};
  // here it tell the exact stock quanit and status
export function StockBadge({ quantity, stockStatus }) {
  const info = stockInfo[stockStatus];

  // Chip is MUI's small rounded label. color, size and variant are its built-in options, so no custom styling is needed
  return (
    <Chip
      label={`${quantity} · ${info.text}`}
      color={info.color}
      size="small"
      variant="outlined"
    />
  );
}


 // status is it active or not
export function StatusBadge({ isActive }) {
  return (
    <Chip
      label={isActive ? "Active" : "Inactive"}
      color={isActive ? "success" : "default"}
      size="small"
      variant="outlined"
    />
  );
}
