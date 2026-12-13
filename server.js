const express = require("express");
const path = require("path");
const { spawnSync } = require("child_process");

const app = express();
const PORT = process.env.PORT || 3000;
const COBOL_PROGRAM = path.join(__dirname, "bin", "aroma-alchemist");

const products = [
  { id: 1, name: "Dior Sauvage", type: "Eau de Parfum · Men", price: 200, stock: 20, image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Invictus", type: "Fresh fragrance · Men", price: 210, stock: 15, image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Black Opium", type: "Eau de Parfum · Women", price: 230, stock: 18, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "BR540", type: "Luxury fragrance · Unisex", price: 240, stock: 12, image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=85" }
];

// Product information is sent to the UI. COBOL independently stores
// the prices and stock limits used for the actual order calculation.
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", (req, res) => {
  res.json({ products });
});

app.post("/api/order", (req, res) => {
  const quantities = req.body && req.body.quantities;

  if (!Array.isArray(quantities) || quantities.length !== products.length) {
    return res.status(400).json({ error: "Please provide a quantity for each product." });
  }

  if (!quantities.every(q => Number.isInteger(q) && q >= 0)) {
    return res.status(400).json({ error: "Quantities must be whole numbers of zero or more." });
  }

  // Send the four quantities to the COBOL program through standard input.
  const input = quantities.map(String).join("\n") + "\n";
  const result = spawnSync(COBOL_PROGRAM, [], {
    input,
    encoding: "utf8",
    timeout: 5000
  });

  if (result.error) {
    return res.status(500).json({
      error: "Could not start the COBOL program. Make sure it has been compiled with npm run build:cobol."
    });
  }

  if (result.status !== 0 || !result.stdout.trim()) {
    return res.status(500).json({ error: result.stderr || "The COBOL program could not process the order." });
  }

  const output = result.stdout.trim().split("|");

  if (output[0] === "ERROR") {
    return res.status(400).json({ error: output[1] || "The order could not be processed." });
  }

  if (output[0] !== "OK" || output.length !== 5) {
    return res.status(500).json({ error: "Unexpected response from the COBOL program." });
  }

  const [status, itemCount, subtotalCents, discountCents, totalCents] = output;

  res.json({
    message: "Order calculated successfully by the COBOL backend.",
    calculatedBy: "COBOL",
    itemCount: Number(itemCount),
    subtotal: Number(subtotalCents) / 100,
    discount: Number(discountCents) / 100,
    total: Number(totalCents) / 100
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Aroma Alchemist is running on http://localhost:${PORT}`);
});