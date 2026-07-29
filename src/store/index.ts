import { configureStore, createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { wooApi } from '@/api/woocommerce';
import type { CartItem, Category, Customer, Order, Product } from '@/types/woocommerce';

export const fetchProducts = createAsyncThunk<Product[], Record<string, unknown> | undefined>('catalog/products', (params) => wooApi.products({ per_page: 20, ...params }));
export const fetchCategories = createAsyncThunk<Category[]>('catalog/categories', wooApi.categories);
export const fetchOrders = createAsyncThunk<Order[], number>('orders/list', wooApi.orders);

const catalog = createSlice({ name: 'catalog', initialState: { products: [] as Product[], categories: [] as Category[], loading: false, error: '' }, reducers: {}, extraReducers: b => b
  .addCase(fetchProducts.pending, s => { s.loading = true; })
  .addCase(fetchProducts.fulfilled, (s, a) => { s.loading = false; s.products = a.payload; })
  .addCase(fetchProducts.rejected, (s, a) => { s.loading = false; s.error = a.error.message ?? 'Unable to load products'; })
  .addCase(fetchCategories.fulfilled, (s, a) => { s.categories = a.payload; }) });
const cart = createSlice({ name: 'cart', initialState: { items: [] as CartItem[] }, reducers: { addToCart: (s, a: PayloadAction<Product>) => { const item = s.items.find(i => i.product.id === a.payload.id); item ? item.quantity++ : s.items.push({ product: a.payload, quantity: 1 }); }, removeFromCart: (s, a: PayloadAction<number>) => { s.items = s.items.filter(i => i.product.id !== a.payload); }, setQuantity: (s, a: PayloadAction<{ id: number; quantity: number }>) => { const item = s.items.find(i => i.product.id === a.payload.id); if (item) item.quantity = Math.max(1, a.payload.quantity); }, clearCart: s => { s.items = []; } } });
const wishlist = createSlice({ name: 'wishlist', initialState: { ids: [] as number[] }, reducers: { toggleWishlist: (s, a: PayloadAction<number>) => { s.ids = s.ids.includes(a.payload) ? s.ids.filter(id => id !== a.payload) : [...s.ids, a.payload]; } } });
const auth = createSlice({ name: 'auth', initialState: { customer: null as Customer | null }, reducers: { setCustomer: (s, a: PayloadAction<Customer | null>) => { s.customer = a.payload; } } });
const orders = createSlice({ name: 'orders', initialState: { items: [] as Order[], loading: false }, reducers: {}, extraReducers: b => b.addCase(fetchOrders.pending, s => { s.loading = true; }).addCase(fetchOrders.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; }) });
export const { addToCart, removeFromCart, setQuantity, clearCart } = cart.actions; export const { toggleWishlist } = wishlist.actions; export const { setCustomer } = auth.actions;
export const store = configureStore({ reducer: { catalog: catalog.reducer, cart: cart.reducer, wishlist: wishlist.reducer, auth: auth.reducer, orders: orders.reducer } });
export type RootState = ReturnType<typeof store.getState>; export type AppDispatch = typeof store.dispatch;
