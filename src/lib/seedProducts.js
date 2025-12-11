// // src/lib/seedProducts.js
// import { supabase } from "./supabaseClient";

// /**
//  * seeds a flat products table if it's empty.
//  * @param {Array} products - array of product objects (like INITIAL_PRODUCTS)
//  */
// export async function seedProductsIfEmpty(products = []) {
//   try {
//     if (!Array.isArray(products) || products.length === 0) {
//       console.log("seedProductsIfEmpty: no products passed — skipping seed.");
//       return { seeded: false, reason: "no-products" };
//     }

//     // Check if table has rows
//     const { data: existing, error: selErr } = await supabase
//       .from("products")
//       .select("id")
//       .limit(1);

//     if (selErr) {
//       console.error("seedProductsIfEmpty: select error", selErr);
//       throw selErr;
//     }

//     if (existing && existing.length > 0) {
//       console.log("Products table already has data. Skipping seed.");
//       return { seeded: false, reason: "already-has-data" };
//     }

//     // Map to flat rows matching the table columns
//     const rows = products.map((p) => ({
//       id: p.id,
//       title: p.title,
//       description: p.description,
//       category: p.category,
//       price: p.price,
//       discount_percentage: p.discountPercentage ?? null,
//       rating: p.rating ?? null,
//       stock: p.stock ?? null,
//       brand: p.brand ?? null,
//       sku: p.sku ?? null,
//       thumbnail: p.thumbnail ?? null
//     }));

//     const { data: upsertData, error: upsertErr } = await supabase
//       .from("products")
//       .upsert(rows, { onConflict: "id" });

//     if (upsertErr) {
//       console.error("seedProductsIfEmpty: upsert error", upsertErr);
//       throw upsertErr;
//     }

//     console.log("seedProductsIfEmpty: seeded", rows.length, "rows.");
//     return { seeded: true, count: rows.length, data: upsertData };
//   } catch (err) {
//     console.error("Seed error:", err);
//     throw err;
//   }
// }


// src/lib/seedProducts.js
import { supabase } from "./supabaseClient";
import { INITIAL_PRODUCTS } from "./initialProducts";

export async function seedProductsIfEmpty(products = INITIAL_PRODUCTS) {
  try {
    if (!products || !Array.isArray(products) || products.length === 0) {
      console.log("No products provided to seed");
      return;
    }

    const { data: existing, error: selErr } = await supabase
      .from("productsTable")   // << CHANGED
      .select("id")
      .limit(1);

    if (selErr) throw selErr;

    if (!existing || existing.length === 0) {
      console.log("Seeding productsTable...");
      const rows = products.map((p) => ({ id: p.id, product: p }));

      const { error: upsertError } = await supabase
        .from("productsTable")   // << CHANGED
        .upsert(rows);

      if (upsertError) throw upsertError;

      console.log("Seed complete");
    } else {
      console.log("productsTable already has data");
    }
  } catch (err) {
    console.error("Seed error:", err);
  }
}
