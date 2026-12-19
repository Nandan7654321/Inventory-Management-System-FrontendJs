import { Button } from "@mui/material";
import { Link } from "react-router";
import PageHeader from "../components/PageHeader";

export default function NotFoundPage() {
  return (
    <div>
      <PageHeader
        title="Page not found"
        subtitle="That address does not exist."
      />
      <Button
        component={Link}
        to="/products"
        variant="contained"
        sx={{ mt: 2 }}
      >
        Go to Products
      </Button>
    </div>
  );
}
