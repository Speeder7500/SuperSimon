import { formatPrice } from "@monorepo/shared/price";
import type { Product } from "@monorepo/shared/product";
import { Hono } from "hono";
import { cors } from "hono/cors";

const products: Product[] = [
    { id: "p1", name: "Café en grains 1 kg", priceCents: 1890 },
    { id: "p2", name: "Thé vert 100 g", priceCents: 650 },
    { id: "p3", name: "Chocolat noir 200 g", priceCents: 349 },
    {id: "p4", name: "Chocolat blanc 1kg", priceCents: 3599}
];

const app = new Hono();

app.use(cors({ origin: "http://localhost:3000" }));

app.get("/products", (c) => c.json(products));

console.log(`Cheapeset: ${formatPrice(Math.min(...products.map((p) => p.priceCents)))}`);

export default { port: 3001, fetch: app.fetch };