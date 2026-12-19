import {
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { formatPrice } from "../../utils/format";
import { StatusBadge, StockBadge } from "./ProductBadges";

export default function ProductTable({
  products,
  sortBy,
  sortDir,
  onSort,
  onView,
  onEdit,
  onDelete,
}) {
  // One clickable header cell. "column" is the word the API understands.
  function sortHeader(column, label, align) {
    const active = sortBy === column;
    return (
      <TableCell align={align} sortDirection={active ? sortDir : false}>
        <TableSortLabel
          active={active}
          direction={active ? sortDir : "asc"}
          onClick={() => onSort(column)}
        >
          {label}
        </TableSortLabel>
      </TableCell>
    );
  }

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            {sortHeader("code", "Code")}
            {sortHeader("name", "Product")}
            <TableCell>Category</TableCell>
            {sortHeader("price", "Unit price", "right")}
            {sortHeader("quantity", "Quantity")}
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
              <TableCell align="right">{formatPrice(p.unitPrice)}</TableCell>
              <TableCell>
                <StockBadge quantity={p.quantity} stockStatus={p.stockStatus} />
              </TableCell>
              <TableCell>
                <StatusBadge isActive={p.isActive} />
              </TableCell>
              <TableCell>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => onView(p)}
                  >
                    View
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => onEdit(p)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => onDelete(p)}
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
  );
}
