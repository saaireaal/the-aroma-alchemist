# Aroma Alchemist

A perfume shopping web application with a real COBOL business-logic backend.

## Project overview

Aroma Alchemist lets customers browse perfumes, choose quantities, and calculate an order total. The browser sends the selected quantities to a Node.js API. The API passes those quantities to a compiled GnuCOBOL program. COBOL validates available stock and calculates the subtotal, discount, and final total. The API returns COBOL's result to the website.

## Microsoft Learn Achievement

Completed the Code with GitHub Codespaces training.

https://learn.microsoft.com/api/achievements/share/en-us/SyrhelDavid-5396/8MYP47AW?sharingId=9FDE598E23D1E9F9

## Website Preview

https://psychic-potato-pjqx7jwp4x5xh99vg-3000.app.github.dev/


## Technology

- **UI:** HTML, CSS, JavaScript
- **API:** Node.js and Express
- **Business logic:** GnuCOBOL
- **Development environment:** GitHub Codespaces

## Project Features

- View available perfumes and prices.
- Choose a perfume and enter the desired quantity.
- Calculate item subtotals and total cart amount.
- Get a 10% discount when the purchase reaches PHP 400.00.
- Process customer payments.
- Calculate and display change.
- Exit the ordering system.


## Products

| Product | Price | Available quantity |
|---|---:|---:|
| Dior Sauvage (M) | PHP 200.00 | 20 |
| Invictus (M) | PHP 210.00 | 15 |
| Black Opium (F) | PHP 230.00 | 18 |
| BR540 (F) | PHP 240.00 | 12 |

Orders of PHP 400.00 or more receive a 10% discount.

## Run in GitHub Codespaces

1. Open this repository on GitHub.
2. Select **Code → Codespaces → Create codespace on main**.
3. Wait for the development container to finish setting up.
4. In the Codespaces terminal, install the Node.js dependencies:

   ```bash
   npm install
   ```

5. Compile the COBOL program:

   ```bash
   npm run build:cobol
   ```

6. Start the web application:

   ```bash
   npm start
   ```

7. Open the forwarded port **3000** from the **Ports** tab. The website will open in a browser.

## How the three components communicate

1. The UI requests the product list from `GET /api/products`.
2. When the customer calculates an order, the UI sends the four selected quantities to `POST /api/order`.
3. The Node.js API passes the quantities to the compiled COBOL program through standard input.
4. COBOL checks the stock limits, calculates the item count and subtotal, applies the 10% discount when the subtotal is at least PHP 400.00, and calculates the final total.
5. COBOL returns its result to Node.js. The API sends the calculated values to the UI as JSON.

The COBOL program is not just included in the repository: the API executes it for each order calculation.

## API endpoints

### `GET /api/products`

Returns the available products, prices, stock quantities, and image URLs.

### `POST /api/order`

Example request:

```json
{
  "quantities": [1, 1, 0, 0]
}
```

The response includes the item count, subtotal, discount, total, and a confirmation that the calculation was performed by COBOL.

## Project structure

```text
aroma-alchemist/
├── .devcontainer/
│   └── devcontainer.json
├── cobol/
│   └── aroma-alchemist.cob
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Developer

**Syrhel Mae David**

Educational project demonstrating a web interface, API integration, and COBOL backend business logic.
An Activity in COBOL Online Shopping Application. 
