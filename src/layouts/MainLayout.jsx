import { Box, Button, Stack, Typography } from "@mui/material";
import { Link, Outlet, useLocation } from "react-router";

function NavItem({ to, label }) {
  const { pathname } = useLocation();
  const isActive = pathname === to;

  return (
    <Button
      component={Link}
      to={to}
      variant={isActive ? "contained" : "text"}
      color={isActive ? "primary" : "inherit"}
      sx={{ justifyContent: "flex-start" }}
    >
      {label}
    </Button>
  );
}

export default function MainLayout() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Box
        component="nav"
        sx={{
          width: 240,
          flexShrink: 0,
          p: 2,
          bgcolor: "secondary.main",
          color: "white",
        }}
      >
        <Typography variant="h6" sx={{ mb: 3 }}>
          Inventory
        </Typography>
        <Stack spacing={1}>
          <NavItem to="/products" label="Products" />
          <NavItem to="/categories" label="Categories" />
        </Stack>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
