export type Image = { id: number; src: string; alt?: string };
export type Category = { id: number; name: string; image?: Image; count: number; slug: string };
export type Product = { id: number; name: string; price: string; regular_price?: string; sale_price?: string; description?: string; short_description?: string; images: Image[]; categories: Category[]; stock_status: string; average_rating?: string; attributes?: { id: number; name: string; options: string[] }[] };
export type CartItem = { product: Product; quantity: number; variation?: Record<string, string> };
export type Customer = { id: number; email: string; first_name: string; last_name: string; username: string; billing?: Record<string, string>; shipping?: Record<string, string> };
export type Order = { id: number; status: string; total: string; date_created: string; line_items: { name: string; quantity: number; total: string }[] };
