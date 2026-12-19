import { Paper, Typography } from "@mui/material";

export default function SummaryCard({ label, value, color = "text.primary" }) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5 }}>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {label}
      </Typography>
      <Typography variant="h4" sx={{ color }}>
        {value}
      </Typography>
    </Paper>
  );
}
