// // src/App.jsx
// import React, { useEffect, useMemo, useState } from "react";
// import { supabase } from "./lib/supabaseClient"; // your client
// import { INITIAL_PRODUCTS } from "./lib/initialProducts";
// import { seedProductsIfEmpty } from "./lib/seedProducts";
// import "./index.css"; // tailwind or your css

// // simple formatting helper
// const formatCurrency = (n) => "\u20B9" + Number(n).toFixed(2);

// // ----------------- TableView -----------------
// function TableView({ products }) {
//   return (
//     <div className="overflow-x-auto bg-white rounded shadow">
//       <table className="min-w-full divide-y">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-4 py-2 text-left">ID</th>
//             <th className="px-4 py-2 text-left">Product</th>
//             <th className="px-4 py-2 text-left">Category</th>
//             <th className="px-4 py-2 text-left">Price</th>
//             <th className="px-4 py-2 text-left">Rating</th>
//             <th className="px-4 py-2 text-left">Stock</th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y">
//           {products.map((p) => (
//             <tr key={p.id} className="hover:bg-gray-50">
//               <td className="px-4 py-2">{p.id}</td>
//               <td className="px-4 py-2 flex items-center gap-3">
//                 <img
//                   src={p.thumbnail || p.images?.[0]}
//                   alt={p.title}
//                   className="w-12 h-12 object-cover rounded"
//                 />
//                 <div>
//                   <div className="font-medium">{p.title}</div>
//                   <div className="text-sm text-gray-500">{p.brand}</div>
//                 </div>
//               </td>
//               <td className="px-4 py-2">{p.category}</td>
//               <td className="px-4 py-2">{formatCurrency(p.price)}</td>
//               <td className="px-4 py-2">{p.rating}</td>
//               <td className="px-4 py-2">{p.stock}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// // ----------------- CardsView -----------------
// function CardsView({ products }) {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//       {products.map((p) => (
//         <article key={p.id} className="bg-white rounded shadow p-4 flex flex-col">
//           <img
//             src={p.thumbnail || p.images?.[0]}
//             alt={p.title}
//             className="w-full h-40 object-cover rounded"
//           />
//           <h3 className="mt-3 font-semibold">{p.title}</h3>
//           <p className="text-sm text-gray-500 line-clamp-2">{p.description}</p>
//           <div className="mt-3 flex items-center justify-between">
//             <div>
//               <div className="text-sm">{p.brand}</div>
//               <div className="font-bold">{formatCurrency(p.price)}</div>
//             </div>
//             <div className="text-right">
//               <div>⭐ {p.rating}</div>
//               <div className="text-xs text-gray-500">Stock: {p.stock}</div>
//             </div>
//           </div>
//         </article>
//       ))}
//     </div>
//   );
// }

// // ----------------- TopBar with Toggle -----------------
// function TopBar({ view, setView, onSearch, search }) {
//   return (
//     <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-4 bg-white rounded shadow">
//       <div className="flex gap-2 items-center">
//         {/* Toggle button */}
//         <button
//           onClick={() => setView(view === "cards" ? "table" : "cards")}
//           aria-pressed={view === "table"}
//           className="px-3 py-1 border rounded flex items-center gap-2"
//         >
//           {view === "cards" ? "Switch to Table view" : "Switch to Cards view"}
//         </button>

//         {/* small search input */}
//         <input
//           value={search}
//           onChange={(e) => onSearch(e.target.value)}
//           placeholder="Search title..."
//           className="px-2 py-1 border rounded"
//         />
//       </div>

//       <div className="text-sm text-gray-600">View: <strong>{view}</strong></div>
//     </div>
//   );
// }

// // ----------------- App -----------------
// export default function App() {
//   const [products, setProducts] = useState([]);
//   const [viewMode, setViewMode] = useState("cards"); // 'cards' or 'table'
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   // load & seed
//   useEffect(() => {
//     let mounted = true;
//     async function load() {
//       try {
//         // if you want to seed, seedProductsIfEmpty should accept INITIAL_PRODUCTS or read it internally
//         await seedProductsIfEmpty(INITIAL_PRODUCTS); // safe: only writes if table empty
//         const { data, error } = await supabase.from("products").select("product"); // adapt to your schema
//         if (error) {
//           console.error("fetch error", error);
//           // fallback: use local INITIAL_PRODUCTS so UI still works while schema is fixed
//           if (mounted) setProducts(INITIAL_PRODUCTS.slice(0, 10)); // first 10 as you asked
//         } else {
//           const items = (data || []).map((r) => r.product ?? r); // if row is {product: {...}} or flat
//           if (mounted) setProducts(items.length ? items : INITIAL_PRODUCTS.slice(0, 10));
//         }
//       } catch (err) {
//         console.error("load error", err);
//         if (mounted) setProducts(INITIAL_PRODUCTS.slice(0, 10));
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     }
//     load();
//     return () => (mounted = false);
//   }, []);

//   // filtered by search
//   const filtered = useMemo(() => {
//     if (!search) return products;
//     const q = search.toLowerCase();
//     return products.filter(
//       (p) =>
//         (p.title || "").toLowerCase().includes(q) ||
//         (p.description || "").toLowerCase().includes(q)
//     );
//   }, [products, search]);

//   return (
//     <div className="min-h-screen p-6 bg-gray-100">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-2xl font-bold mb-4">Product viewer</h1>

//         <TopBar view={viewMode} setView={setViewMode} onSearch={setSearch} search={search} />

//         <div className="mt-4">
//           {loading ? (
//             <div className="p-6 bg-white rounded shadow">Loading...</div>
//           ) : viewMode === "table" ? (
//             <TableView products={filtered} />
//           ) : (
//             <CardsView products={filtered} />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// src/App.jsx
import React, { useEffect, useMemo, useState } from "react";
import { SignedIn, SignedOut, SignInButton, SignOutButton } from "@clerk/clerk-react";
import { supabase } from "./lib/supabaseClient";
import { INITIAL_PRODUCTS } from "./lib/initialProducts";
import { seedProductsIfEmpty } from "./lib/seedProducts";

import TableView from "./components/TableView";
import CardsView from "./components/CardsView";

export default function App() {
  const [viewMode, setViewMode] = useState(() => localStorage.getItem("viewMode") || "cards");
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 12;
  const [loading, setLoading] = useState(true);

  useEffect(() => localStorage.setItem("viewMode", viewMode), [viewMode]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        // seed first 10 products only (optionally)
        await seedProductsIfEmpty(INITIAL_PRODUCTS.slice(0, 10));

        // fetch from supabase: adapt the column name to your table design
        const { data, error } = await supabase.from("products").select("product");
        if (error) {
          console.warn("Supabase read error, falling back to local data:", error);
          if (mounted) setProducts(INITIAL_PRODUCTS.slice(0, 10));
        } else {
          const items = (data || []).map((r) => r.product ?? r);
          if (mounted) setProducts(items.length ? items : INITIAL_PRODUCTS.slice(0, 10));
        }
      } catch (err) {
        console.error("load error", err);
        if (mounted) setProducts(INITIAL_PRODUCTS.slice(0, 10));
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, []);

  const filtered = useMemo(() => {
    let list = products.slice();
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) =>
        ((p.title || "") + " " + (p.description || "")).toLowerCase().includes(q)
      );
    }
    return list;
  }, [products, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageProducts = filtered.slice((page - 1) * perPage, page * perPage);

  return (
  <div className="min-h-screen p-6 bg-gray-100">
    <div className="max-w-6xl mx-auto">

      {/* ✔ Header visible ONLY when logged in */}
      <SignedIn>
        <h1 className="text-2xl font-bold mb-4">Products — Supabase + Clerk Demo</h1>

        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setViewMode((v) => (v === "cards" ? "table" : "cards"))}
              className="px-3 py-1 border rounded"
            >
              Toggle to {viewMode === "table" ? "Cards" : "Table"}
            </button>

            <input
              className="px-2 py-1 border rounded"
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div>
            <SignOutButton>
              <button className="px-3 py-1 bg-red-600 text-white rounded">Sign out</button>
            </SignOutButton>
          </div>
        </div>
      </SignedIn>

      {/* Logged-out screen */}
      <SignedOut>
        <div className="p-6 bg-white rounded shadow text-center">
          <p className="mb-3">Please sign in to view products.</p>
          <SignInButton>
            <button className="px-4 py-2 bg-blue-600 text-white rounded">Sign in</button>
          </SignInButton>
        </div>
      </SignedOut>

      {/* Main content when logged IN */}
      <SignedIn>
        <div className="mb-4">
          {loading ? (
            <div className="p-6 bg-white rounded shadow">Loading...</div>
          ) : viewMode === "table" ? (
            <TableView products={filtered} page={page} perPage={perPage} />
          ) : (
            <CardsView products={pageProducts} />
          )}

          {/* Pagination */}
          {!loading && filtered.length > 0 && (
            <div className="flex items-center justify-between mt-4">
              <div>
                Showing {Math.min((page - 1) * perPage + 1, filtered.length)} -{" "}
                {Math.min(page * perPage, filtered.length)} of {filtered.length}
              </div>

              <div className="flex gap-2">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-2 py-1 border rounded">
                  Prev
                </button>

                <div className="px-2 py-1 border rounded">Page {page} / {totalPages}</div>

                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-2 py-1 border rounded">
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </SignedIn>
    </div>
  </div>
);

}
