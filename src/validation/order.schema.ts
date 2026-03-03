import * as yup from "yup";

export const orderSchema = yup.object({
  name: yup.string().required("Name is required"),

  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),

  phone: yup
    .string()
    .min(10, "Phone must be at least 10 digits")
    .required("Phone is required"),

  address: yup.string().required("Address is required"),

  quantity: yup
    .number()
    .typeError("Quantity must be a number")
    .min(1, "Minimum quantity is 1")
    .required("Quantity is required"),

  pricePerUnit: yup
    .number()
    .typeError("Price must be a number")
    .min(1, "Price must be at least 1")
    .required("Price is required"),

  discount: yup
    .number()
    .min(0)
    .max(100)
    .required(),

  tax: yup
    .number()
    .min(0)
    .max(100)
    .required(),

  shipping: yup
    .number()
    .min(0)
    .required(),
});