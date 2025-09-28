// Fix: Defined the GlossaryItem and CartItem types for the application.
export interface GlossaryItem {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageURL: string;
  category: string;
}

export interface CartItem extends GlossaryItem {
  quantity: number;
}
