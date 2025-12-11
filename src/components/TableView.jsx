// // src/components/TableView.jsx
// import React from "react";

// export default function TableView({ products = [], page = 1, perPage = 12 }) {
//   const start = (page - 1) * perPage;
//   const pageItems = products.slice(start, start + perPage);

//   function formatCurrency(n) {
//     return "\u20B9" + Number(n).toFixed(2);
//   }

//   return (
//     <div className="overflow-x-auto w-full bg-white rounded shadow">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-4 py-2 text-left">ID</th>
//             <th className="px-4 py-2 text-left">Title</th>
//             <th className="px-4 py-2 text-left">Category</th>
//             <th className="px-4 py-2 text-left">Price</th>
//             <th className="px-4 py-2 text-left">Rating</th>
//             <th className="px-4 py-2 text-left">Stock</th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {pageItems.map((p) => (
//             <tr key={p.id} className="hover:bg-gray-50">
//               <td className="px-4 py-2">{p.id}</td>
//               <td className="px-4 py-2 flex gap-3 items-center">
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
//       {products.length === 0 && <div className="p-4 text-gray-500">No products found.</div>}
//     </div>
//   );
// }


// src/components/TableView.jsx
import React from "react";

function formatCurrency(n) { return "\u20B9" + Number(n || 0).toFixed(2); }

export default function TableView({ products = [], page = 1, perPage = 12 }) {
  const start = (page - 1) * perPage;
  const pageItems = products.slice(start, start + perPage);

  return (
    <div className="overflow-x-auto w-full bg-white rounded shadow">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Product</th>
            <th className="px-4 py-2 text-left">Category</th>
            <th className="px-4 py-2 text-left">Price</th>
            <th className="px-4 py-2 text-left">Rating</th>
            <th className="px-4 py-2 text-left">Stock</th>
          </tr>
        </thead>
        <tbody>
          {pageItems.map((p) => (
            <tr key={p.id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3">{p.id}</td>
              <td className="px-4 py-3 flex items-center gap-3">
                <img src={p.thumbnail} alt={p.title} className="w-12 h-12 object-cover rounded" />
                <div>
                  <div className="font-medium">{p.title}</div>
                  <div className="text-xs text-gray-500">{p.brand}</div>
                </div>
              </td>
              <td className="px-4 py-3">{p.category}</td>
              <td className="px-4 py-3">{formatCurrency(p.price)}</td>
              <td className="px-4 py-3">{p.rating}</td>
              <td className="px-4 py-3">{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
