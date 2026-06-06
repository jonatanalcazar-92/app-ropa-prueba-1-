# Shoppy Five Style Store

Aplicación full-stack para una tienda de ropa online con estética tipo **Shoppy Five**: hero visual, catálogo filtrable, carrito instantáneo y backend REST para productos, categorías y pedidos.

## Stack

- **Frontend:** HTML, CSS responsive y JavaScript vanilla.
- **Backend:** Node.js nativo con `node:http`, sin dependencias externas.
- **Testing:** Node test runner y `fetch` nativo.

## Scripts

```bash
npm run dev
npm run build
npm test
```

El servidor se inicia en `http://localhost:4000`, sirve el frontend desde `frontend/` y expone la API bajo `/api`. Si el frontend se sirve desde otro host, puedes definir `window.SHOPPY_API_URL` antes de cargar `frontend/src/main.js`.

## API

- `GET /api/health`
- `GET /api/categories`
- `GET /api/products?category=streetwear&q=hoodie&sort=rating`
- `GET /api/products/:id`
- `POST /api/orders`
