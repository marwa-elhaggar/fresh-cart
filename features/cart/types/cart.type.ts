export interface Product {
  _id: string;
  title: string;
  quantity: number;
  imageCover: string;
  category: {
    _id: string;
    name: string;
    slug: string;
  };
  brand: {
    _id: string;
    name: string;
  };
  ratingsAverage: number;
  id: string;
}

export interface CartItem {
  count: number;
  _id: string;
  product: Product;
  price: number;
}

export interface CartData {
  _id: string;
  cartOwner: string;
  products: CartItem[]; 
  createdAt: string;
  updatedAt: string;
  totalCartPrice: number;
  numOfCartItems: number;
  
}

export interface CartResponse {
cartId:string;
  status: string;
  numOfCartItems: number;
  data: CartData;
  message:string;
}