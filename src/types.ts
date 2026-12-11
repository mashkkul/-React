export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
}

export interface DummyJsonProductsResponse {
  products: Product[];
}