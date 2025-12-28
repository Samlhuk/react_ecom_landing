export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

export const calculateSubtotal = (
  items: Array<{ price: number; quantity: number }>
): number => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const calculateTax = (
  subtotal: number,
  taxRate: number = 0.08
): number => {
  return subtotal * taxRate;
};

export const calculateTotal = (
  subtotal: number,
  tax: number,
  shipping: number = 0
): number => {
  return subtotal + tax + shipping;
};
