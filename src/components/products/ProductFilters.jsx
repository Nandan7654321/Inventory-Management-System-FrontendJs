import { Button, MenuItem, Paper, Stack, TextField } from "@mui/material";

const selectSlots = {
  select: { displayEmpty: true },
  inputLabel: { shrink: true },
};

export default function ProductFilters({
  query,
  categories,
  onChange,
  onClear,
}) {
  const handle = (name) => (event) => onChange(name, event.target.value);

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        <TextField
          label="Search"
          placeholder="Name or product code"
          size="small"
          value={query.search}
          onChange={handle("search")}
          slotProps={{ inputLabel: { shrink: true } }}
          sx={{ flexGrow: 1 }}
        />

        <TextField
          select
          label="Category"
          size="small"
          value={query.categoryId}
          onChange={handle("categoryId")}
          slotProps={selectSlots}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All categories</MenuItem>
          {categories.map((c) => (
            <MenuItem key={c.categoryId} value={String(c.categoryId)}>
              {c.categoryName}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Status"
          size="small"
          value={query.status}
          onChange={handle("status")}
          slotProps={selectSlots}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All statuses</MenuItem>
          <MenuItem value="true">Active</MenuItem>
          <MenuItem value="false">Inactive</MenuItem>
        </TextField>

        <TextField
          select
          label="Stock"
          size="small"
          value={query.stock}
          onChange={handle("stock")}
          slotProps={selectSlots}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All stock</MenuItem>
          <MenuItem value="normal">Normal</MenuItem>
          <MenuItem value="low">Low (1-10)</MenuItem>
          <MenuItem value="outofstock">Out of stock</MenuItem>
        </TextField>

        <Button variant="outlined" onClick={onClear}>
          Clear filters
        </Button>
      </Stack>
    </Paper>
  );
}
