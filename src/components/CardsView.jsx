// // src/components/CardsView.jsx
// import React, { useMemo } from "react";

// /**
//  * Props
//  * - products: array of product objects
//  * - onView(product) optional: called when "View" clicked
//  * - onAddToCart(product) optional: called when "Add to cart" clicked
//  */
// export default function CardsView({ products = [], onView, onAddToCart }) {
//   const formatCurrency = (n) => "\u20B9" + Number(n).toFixed(2);

//   // helper to render star rating (rounded to .5)
//   const Stars = ({ value = 0 }) => {
//     const filled = Math.floor(value);
//     const half = value - filled >= 0.5;
//     const empty = 5 - filled - (half ? 1 : 0);
//     return (
//       <div className="flex items-center gap-0.5" aria-hidden>
//         {Array.from({ length: filled }).map((_, i) => (
//           <svg key={"f" + i} className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
//             <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.955c.3.922-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.784.57-1.84-.196-1.54-1.118l1.286-3.955a1 1 0 00-.364-1.118L2.063 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
//           </svg>
//         ))}
//         {half && (
//           <svg className="w-4 h-4" viewBox="0 0 20 20" aria-hidden>
//             <defs>
//               <linearGradient id="half">
//                 <stop offset="50%" stopColor="currentColor" />
//                 <stop offset="50%" stopColor="transparent" />
//               </linearGradient>
//             </defs>
//             <path fill="url(#half)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.955c.3.922-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.784.57-1.84-.196-1.54-1.118l1.286-3.955a1 1 0 00-.364-1.118L2.063 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
//           </svg>
//         )}
//         {Array.from({ length: empty }).map((_, i) => (
//           <svg key={"e" + i} className="w-4 h-4 text-gray-300" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
//             <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.955c.3.922-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.784.57-1.84-.196-1.54-1.118l1.286-3.955a1 1 0 00-.364-1.118L2.063 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
//           </svg>
//         ))}
//       </div>
//     );
//   };

//   // small helper to compute discounted price
//   const priceInfo = (p) => {
//     const price = Number(p.price ?? 0);
//     const discount = Number(p.discountPercentage ?? p.discount_percentage ?? 0);
//     if (discount > 0) {
//       const discounted = +(price * (1 - discount / 100)).toFixed(2);
//       return { original: price, discounted, discount };
//     }
//     return { original: price, discounted: null, discount: 0 };
//   };

//   return (
//     <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//       {products.length === 0 && (
//         <div className="p-6 col-span-full text-center text-gray-500">No products available.</div>
//       )}

//       {products.map((p) => {
//         const { original, discounted, discount } = priceInfo(p);
//         const tags = Array.isArray(p.tags) ? p.tags.slice(0, 3) : [];

//         return (
//           <article
//             key={p.id}
//             className="relative bg-white rounded-2xl shadow hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
//             aria-labelledby={`product-${p.id}-title`}
//             role="group"
//           >
//             {/* image area */}
//             <div className="relative w-full h-44 sm:h-48 md:h-44 lg:h-48 bg-gray-50">
//               {discount > 0 && (
//                 <span className="absolute left-3 top-3 bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded z-10">
//                   {Math.round(discount)}% OFF
//                 </span>
//               )}
//               <img
//                 src={p.thumbnail || p.images?.[0]}
//                 alt={p.title}
//                 loading="lazy"
//                 className="object-cover w-full h-full"
//                 onError={(e) => {
//                   e.currentTarget.onerror = null;
//                   e.currentTarget.src = "https://via.placeholder.com/400x300?text=No+Image";
//                 }}
//               />
//               <div className="absolute right-3 top-3 flex flex-col gap-2">
//                 <button
//                   onClick={() => onView?.(p)}
//                   aria-label={`View ${p.title}`}
//                   className="opacity-80 hover:opacity-100 bg-white/80 backdrop-blur px-2 py-1 rounded text-xs"
//                 >
//                   View
//                 </button>
//               </div>
//             </div>

//             {/* content */}
//             <div className="p-4 flex-1 flex flex-col">
//               <header className="mb-2">
//                 <h3 id={`product-${p.id}-title`} className="text-sm font-semibold leading-snug line-clamp-2">
//                   {p.title}
//                 </h3>
//                 <div className="text-xs text-gray-500 mt-1">{p.brand}</div>
//               </header>

//               <p className="text-sm text-gray-600 flex-1 mb-3 line-clamp-3" title={p.description}>
//                 {p.description || "No description available."}
//               </p>

//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   {discounted != null ? (
//                     <div className="flex items-baseline gap-2">
//                       <span className="text-lg font-bold">{formatCurrency(discounted)}</span>
//                       <span className="text-xs text-gray-500 line-through">{formatCurrency(original)}</span>
//                     </div>
//                   ) : (
//                     <div className="text-lg font-bold">{formatCurrency(original)}</div>
//                   )}
//                   <div className="text-xs text-gray-500 mt-0.5">
//                     {p.availabilityStatus || (p.stock > 0 ? "In Stock" : "Out of stock")}
//                   </div>
//                 </div>

//                 <div className="text-right">
//                   <Stars value={Number(p.rating ?? 0)} />
//                   <div className="text-xs text-gray-400 mt-0.5">Stock: {p.stock ?? 0}</div>
//                 </div>
//               </div>

//               {/* tags and actions */}
//               <div className="mt-3 flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-2 flex-wrap">
//                   {tags.map((t) => (
//                     <span key={t} className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-700">
//                       {t}
//                     </span>
//                   ))}
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() => onAddToCart?.(p)}
//                     disabled={p.stock <= 0}
//                     className={`px-3 py-1 rounded-full text-sm font-medium transition ${
//                       p.stock > 0 ? "bg-green-600 text-white hover:bg-green-700" : "bg-gray-200 text-gray-500 cursor-not-allowed"
//                     }`}
//                     aria-disabled={p.stock <= 0}
//                   >
//                     Add
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </article>
//         );
//       })}
//     </div>
//   );
// }


// src/components/CardsView.jsx
import React from "react";

function formatCurrency(n) { return "\u20B9" + Number(n || 0).toFixed(2); }

export default function CardsView({ products = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.length === 0 ? (
        <div className="p-6 bg-white rounded shadow col-span-full text-center text-gray-500">
          No products found.
        </div>
      ) : null}

      {products.map((p) => (
        <article key={p.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
          <div className="relative w-full h-44 rounded overflow-hidden bg-gray-100">
            <img
              src={p.thumbnail || p.images?.[0] || ""}
              alt={p.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-3 flex-1">
            <h3 className="text-md font-semibold leading-tight">{p.title}</h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-3">{p.description}</p>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-400">{p.brand}</div>
              <div className="font-bold text-lg">{formatCurrency(p.price)}</div>
            </div>

            <div className="text-right">
              <div className="text-sm">⭐ {p.rating ?? "-"}</div>
              <div className={`text-xs mt-1 ${p.stock > 10 ? "text-green-600" : "text-yellow-600"}`}>
                {p.stock > 0 ? `Stock: ${p.stock}` : "Out of stock"}
              </div>
            </div>
          </div>

          <div className="mt-3 flex gap-2">
            <button className="flex-1 px-3 py-1 border rounded text-sm">View</button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Add</button>
          </div>
        </article>
      ))}
    </div>
  );
}
