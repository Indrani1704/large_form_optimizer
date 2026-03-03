import { useState } from "react";
import type { FormValues } from "../types/interface/form.types";

export const useFormState = () => {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    address: "",
    productName: "",
    quantity: 0,
    price: 0,
    tax: 0,
    discount: 0,
  });

  return { values, setValues };
};