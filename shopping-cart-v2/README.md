# Basket

A small shop with a React frontend and an Express backend. The backend loads the
products from https://dummyjson.com/products once and serves them from memory.
The frontend only calls the backend.

## Start

Node 22.12 or newer is needed. Open two terminals in this folder.

Backend, http://localhost:4000

    cd backend
    npm install
    npm start

Frontend, http://localhost:5174

    cd frontend
    npm install
    npm run dev

## Endpoints

- `GET /products` - all products
- `GET /products/:id` - a single product
- `GET /products/search?q=phone` - search
- `POST /cart` - add a product, `{ "productId": 1, "quantity": 2 }`
- `GET /cart` - what is in the cart
- `PUT /cart/:id` - change the quantity, `{ "quantity": 3 }`
- `DELETE /cart/:id` - remove one product
- `DELETE /cart` - empty the cart
- `GET /cart/summary` - number of products, units and the total

The id in `/cart/:id` is the product id. There is one cart, kept in memory, so it
is gone after a restart.

Screenshots are in `frontend/public/screenshots` and on the Screenshots page.
