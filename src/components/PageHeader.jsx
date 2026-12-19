import { Stack, Typography } from "@mui/material";

export default function PageHeader({ title, subtitle, action }) {
  return (
    <Stack
      direction="row"
      sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
    >
      <div>
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
        <Typography sx={{ color: "text.secondary" }}>{subtitle}</Typography>
      </div>
      {action}
    </Stack>
  );
}
