export interface FormValues {
  name: string;
  email: string;
  phone: string;
  address: string;

  productName: string;
  quantity: number;
  price: number;
  tax: number;
  discount: number;
}

export interface FormInputProps {
  label: string;
  name: keyof FormValues;
  type?: string;
  value: string | number;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}