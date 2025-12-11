// import React, { useEffect, useMemo, useState } from "react";
// import { SignedIn, SignedOut, SignInButton, SignOutButton } from "@clerk/clerk-react";
// import { supabase } from "./lib/supabaseClient";
// import { INITIAL_PRODUCTS } from "./lib/initialProducts";
// import { seedProductsIfEmpty } from "./lib/seedProducts";

// import TableView from "./components/TableView";
// import CardsView from "./components/CardsView";

// export default function App() {
//   const [viewMode, setViewMode] = useState(() => localStorage.getItem("viewMode") || "cards");
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const perPage = 12;
//   const [loading, setLoading] = useState(true);

//   useEffect(() => localStorage.setItem("viewMode", viewMode), [viewMode]);

//   useEffect(() => {
//     let mounted = true;
//     async function load() {
//       setLoading(true);
//       try {
//         // seed first 10 products only (optionally)
//         await seedProductsIfEmpty(INITIAL_PRODUCTS.slice(0, 10));

//         // fetch from supabase: adapt the column name to your table design
//         const { data, error } = await supabase.from("products").select("product");
//         if (error) {
//           console.warn("Supabase read error, falling back to local data:", error);
//           if (mounted) setProducts(INITIAL_PRODUCTS.slice(0, 10));
//         } else {
//           const items = (data || []).map((r) => r.product ?? r);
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

//   const filtered = useMemo(() => {
//     let list = products.slice();
//     if (search) {
//       const q = search.toLowerCase();
//       list = list.filter((p) =>
//         ((p.title || "") + " " + (p.description || "")).toLowerCase().includes(q)
//       );
//     }
//     return list;
//   }, [products, search]);

//   const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
//   const pageProducts = filtered.slice((page - 1) * perPage, page * perPage);

//   return (
//   <div className="min-h-screen p-6 bg-gray-100">
//     <div className="max-w-6xl mx-auto">

//       {/* ✔ Header visible ONLY when logged in */}
//       <SignedIn>
//         <h1 className="text-2xl font-bold mb-4">Products — Supabase + Clerk Demo</h1>

//         <div className="flex items-center justify-between gap-4 mb-4">
//           <div className="flex gap-2 items-center">
//             <button
//               onClick={() => setViewMode((v) => (v === "cards" ? "table" : "cards"))}
//               className="px-3 py-1 border rounded"
//             >
//               Toggle to {viewMode === "table" ? "Cards" : "Table"}
//             </button>

//             <input
//               className="px-2 py-1 border rounded"
//               placeholder="Search..."
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setPage(1);
//               }}
//             />
//           </div>

//           <div>
//             <SignOutButton>
//               <button className="px-3 py-1 bg-red-600 text-white rounded">Sign out</button>
//             </SignOutButton>
//           </div>
//         </div>
//       </SignedIn>

//       {/* Logged-out screen */}
//       <SignedOut>
//         <div className="p-6 bg-white rounded shadow text-center">
//           <p className="mb-3">Please sign in to view products.</p>
//           <SignInButton>
//             <button className="px-4 py-2 bg-blue-600 text-white rounded">Sign in</button>
//           </SignInButton>
//         </div>
//       </SignedOut>

//       {/* Main content when logged IN */}
//       <SignedIn>
//         <div className="mb-4">
//           {loading ? (
//             <div className="p-6 bg-white rounded shadow">Loading...</div>
//           ) : viewMode === "table" ? (
//             <TableView products={filtered} page={page} perPage={perPage} />
//           ) : (
//             <CardsView products={pageProducts} />
//           )}

//           {/* Pagination */}
//           {!loading && filtered.length > 0 && (
//             <div className="flex items-center justify-between mt-4">
//               <div>
//                 Showing {Math.min((page - 1) * perPage + 1, filtered.length)} -{" "}
//                 {Math.min(page * perPage, filtered.length)} of {filtered.length}
//               </div>

//               <div className="flex gap-2">
//                 <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-2 py-1 border rounded">
//                   Prev
//                 </button>

//                 <div className="px-2 py-1 border rounded">Page {page} / {totalPages}</div>

//                 <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-2 py-1 border rounded">
//                   Next
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </SignedIn>
//     </div>
//   </div>
// );

// }

// src/App.jsx
import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "./lib/supabaseClient";
import { seedProductsIfEmpty } from "./lib/seedProducts";
import { INITIAL_PRODUCTS } from "./lib/initialProducts";
import CardsView from "./components/CardsView";
import TableView from "./components/TableView";
import { SignedIn, SignedOut, SignInButton, SignOutButton } from "@clerk/clerk-react";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("cards");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 12;

  useEffect(() => {
  let mounted = true;

  async function load() {
    setLoading(true);
    try {
      await seedProductsIfEmpty(INITIAL_PRODUCTS);

      const { data, error } = await supabase
        .from("productsTable")  // << CHANGED
        .select("product");

      if (error) throw error;

      const items = (data || []).map((row) => row.product);
      if (mounted) setProducts(items);
    } catch (err) {
      console.error("load error", err);
    } finally {
      if (mounted) setLoading(false);
    }
  }

  load();
  return () => (mounted = false);
}, []);


  const filtered = useMemo(() => {
    if (!search) return products;
    const q = search.toLowerCase();
    return products.filter((p) => (p.title + " " + (p.description || "")).toLowerCase().includes(q));
  }, [products, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageProducts = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Header visible only when user is signed in */}
        <SignedIn>
          <header className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Products — Supabase + Clerk Demo</h1>
            <div className="flex gap-2 items-center">
              <button onClick={() => setViewMode((v) => (v === "cards" ? "table" : "cards"))} className="px-3 py-1 border rounded">
                Toggle to {viewMode === "table" ? "Cards" : "Table"}
              </button>
              <SignOutButton>
                <button className="px-3 py-1 bg-red-600 text-white rounded">Sign out</button>
              </SignOutButton>
            </div>
          </header>
        </SignedIn>

        {/* Sign In prompt */}
        <SignedOut>
          <div className="p-6 bg-white rounded shadow text-center">
            <p className="mb-3">Please sign in to view products.</p>
            <SignInButton>
              <button className="px-4 py-2 bg-blue-600 text-white rounded">Sign in</button>
            </SignInButton>
          </div>
        </SignedOut>

        {/* Main content for signed in users */}
        <SignedIn>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex gap-2 items-center">
              <input
                className="px-2 py-1 border rounded"
                placeholder="Search..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              />
            </div>
          </div>

          {loading ? (
            <div className="p-6 bg-white rounded shadow">Loading...</div>
          ) : viewMode === "table" ? (
            <TableView products={filtered} page={page} perPage={perPage} />
          ) : (
            <CardsView products={pageProducts} />
          )}

          {!loading && filtered.length > 0 && (
            <div className="flex items-center justify-between mt-4">
              <div>Showing {Math.min((page - 1) * perPage + 1, filtered.length)} - {Math.min(page * perPage, filtered.length)} of {filtered.length}</div>
              <div className="flex gap-2">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-2 py-1 border rounded">Prev</button>
                <div className="px-2 py-1 border rounded">Page {page} / {totalPages}</div>
                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-2 py-1 border rounded">Next</button>
              </div>
            </div>
          )}
        </SignedIn>
      </div>
    </div>
  );
}
