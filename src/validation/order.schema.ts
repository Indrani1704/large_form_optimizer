import * as yup from "yup";

export const orderSchema = yup.object({
  name: yup.string().required("Name required"),
  email: yup.string().email().required(),
  address: yup.string().required(),
  phone: yup.string().min(10).required(),
  quantity: yup.number().min(1).required(),
  pricePerUnit: yup.number().min(1).required(),
  discount: yup.number().min(0).max(100).required(),
  tax: yup.number().min(0).max(100).required(),
  shipping: yup.number().min(0).required()
});