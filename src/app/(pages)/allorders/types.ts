export type Order = {
  id: number; 
  _id: string;
  shippingAddress?: { details: string; phone: string; city: string };
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  cartItems: {
    _id: string;
    count: number;
    price: number;
    product: { _id: string; title: string; imageCover: string };
  }[];
};
