# The Woman Theory Mobile App

Production-ready React Native + Expo ecommerce app for https://thewomantheory.com using WooCommerce REST APIs.

## Stack

- Expo + React Native + TypeScript
- React Navigation native stack and bottom tabs
- Redux Toolkit for catalog, cart, wishlist, auth, and orders state
- Axios WooCommerce REST client

## Configuration

Create WooCommerce REST API credentials in WordPress, then provide them to Expo at build/runtime:

```bash
EXPO_PUBLIC_WC_CONSUMER_KEY=ck_xxx
EXPO_PUBLIC_WC_CONSUMER_SECRET=cs_xxx
```

The app defaults to `https://thewomantheory.com` and never hardcodes catalog data. Products, categories, customers, and orders are loaded through WooCommerce endpoints.

## Commands

```bash
npm install
npm run start
npm run android
npm run ios
npm run typecheck
```
