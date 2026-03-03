import React, { useCallback, useMemo } from "react";
import {
  Container,
  Paper,
  Typography,
  Grid,
  Button,
  Divider,
} from "@mui/material";
import FormInput from "./FormInput";
import Summary from "./Summary";
import { useFormState } from "../hooks/useFormState";

const LargeForm: React.FC = () => {
  const { values, setValues } = useFormState();

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;

      setValues((prev) => ({
        ...prev,
        [name]:
          name === "quantity" ||
          name === "price" ||
          name === "tax" ||
          name === "discount"
            ? Number(value)
            : value,
      }));
    },
    [setValues]
  );

  const totalCost = useMemo(() => {
    console.log("Calculating total...");

    const subtotal = values.quantity * values.price;
    const taxAmount = (subtotal * values.tax) / 100;
    const discountAmount = (subtotal * values.discount) / 100;

    return subtotal + taxAmount - discountAmount;
  }, [values.quantity, values.price, values.tax, values.discount]);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      console.log("Submitted Data:", values);
      alert("Form Submitted Successfully!");
    },
    [values]
  );

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Professional Order Form
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Personal Info */}
            <Grid item xs={12} sm={6}>
              <FormInput
                label="Full Name"
                name="name"
                value={values.name}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormInput
                label="Email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormInput
                label="Phone"
                name="phone"
                value={values.phone}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormInput
                label="Address"
                name="address"
                value={values.address}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          <Grid container spacing={3}>
            {/* Product Info */}
            <Grid item xs={12} sm={6}>
              <FormInput
                label="Product Name"
                name="productName"
                value={values.productName}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormInput
                label="Quantity"
                name="quantity"
                type="number"
                value={values.quantity}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormInput
                label="Price"
                name="price"
                type="number"
                value={values.price}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormInput
                label="Tax (%)"
                name="tax"
                type="number"
                value={values.tax}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormInput
                label="Discount (%)"
                name="discount"
                type="number"
                value={values.discount}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Summary total={totalCost} />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            sx={{ mt: 4, py: 1.5, fontWeight: 600 }}
          >
            Submit Order
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default LargeForm;