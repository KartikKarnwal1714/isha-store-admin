# OGY Store | Admin panel

This source package was tested with Node.js 24 and npm. Extract it to its own folder. Open a terminal in the folder containing package.json. Keep your existing repository history, hosting settings and private environment values.

## Local preview

1. Start the updated backend. The default API address is `http://localhost:5000/api`.
2. For another backend, copy `.env.example` to `.env` and set `VITE_API_URL`.
3. Run `npm ci`, then `npm run dev`. Open the local address printed by Vite.

## Deployment

1. Back up the existing release. Deploy the updated backend first.
2. Set `VITE_API_URL` to your hosted API address ending in `/api` before building. This value is public. Keep private keys on the server.
3. Run `npm ci` and `npm run build` with build dependencies installed. A build host can run these commands from the project root.
4. Publish the full contents of `dist` together. Keep the current single-page app fallback to `index.html` and publish all generated chunks. Exclude `node_modules` from uploads.
5. Check the product list and reload the page after publishing.

## Catalogue and notifications

The product list requests a summary for each item. Open Edit to get the full gallery, all variants and delivery weights. The notification bell fetches the unread count on page load and message text when opened. It loads the sound on a new order.

Use the jewellery audience field to choose Men, Women, Kids or Unisex. Kids' suggestions require a child-specific tag. Untagged jewellery remains in the catalogue.
