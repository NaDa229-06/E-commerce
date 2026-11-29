export type CartItem = {
  _id: string;
  count: number; 
  price: number; 
  product: {
    _id: string;
    title: string;
    imageCover: string;
    quantity: number; 
    category: { name: string };
  };
};

export type Cart = {
  numOfCartItems: number; 
  cartId: string;
  data: {
    _id: string;
    products: CartItem[];
    totalCartPrice: number;
    totalPriceAfterDiscount?: number; 
  };
};
