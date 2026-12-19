import { Box, Breadcrumbs, Button, Stack, Typography } from "@mui/material";
import { Link, Outlet, useLocation } from "react-router";

const pageTitles = {
  "/products": "Products",
  "/categories": "Categories",
};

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
  const { pathname } = useLocation();
  const title = pageTitles[pathname] ?? "Not found";

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar: only on medium screens and wider */}
      <Box
        component="nav"
        sx={{
          display: { xs: "none", md: "block" },
          width: 240,
          flexShrink: 0,
          p: 2,
          bgcolor: "secondary.main",
          color: "white",
        }}
      >
        <Typography variant="h6">Inventory</Typography>
        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          Management system
        </Typography>
        <Stack spacing={1} sx={{ mt: 4 }}>
          <NavItem to="/products" label="Products" />
          <NavItem to="/categories" label="Categories" />
        </Stack>
      </Box>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        {/* Top bar */}
        <Box
          component="header"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            px: { xs: 2, md: 4 },
            py: 1.5,
            bgcolor: "background.paper",
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <Breadcrumbs separator="/">
            <Typography sx={{ color: "text.secondary" }}>Inventory</Typography>
            <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
          </Breadcrumbs>

          {/* Navigation for small screens, where the sidebar is hidden */}
          <Stack
            direction="row"
            spacing={1}
            sx={{ display: { xs: "flex", md: "none" } }}
          >
            <NavItem to="/products" label="Products" />
            <NavItem to="/categories" label="Categories" />
          </Stack>
        </Box>

        <Box component="main" sx={{ p: { xs: 2, md: 4 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
