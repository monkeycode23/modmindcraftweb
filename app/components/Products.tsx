"use client";
// components/Products.jsx

import { useEffect, useState } from "react";
import AddProductModal from "./AddProductModal";

export default function AdminProducts({
  products,
  totalPages,
  currentPage,
  itemsPerPage,
  total,
}) {
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Cambia según prefieras
  const [filterName, setFilterName] = useState("");

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const page = currentPage;

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const openModal = (product = null) => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  useEffect(() => {
    return () => {};
  }, []);

  const handleDelete = (productId) => {
    console.log("Delete product:", productId);
    // Aquí llama tu API para eliminar
  };

  return (
    <div>
      {/* Botón Agregar Producto */}
      <button
        onClick={() => openModal()}
        className="mb-4 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-xl font-semibold"
      >
        Add Product
      </button>

      <div className="flex justify-between items-center">
        {/* Filtro por nombre */}
        <div className="mb-4 flex gap-2 items-center">
          <input
            type="text"
            placeholder="Buscar por nombre"
            value={filterName}
            onChange={(e) => setFilterName(e.target.value)}
            className="p-2 rounded-md bg-zinc-800 border border-white/20 text-white"
          />
        </div>

        {/* Paginación */}
        <div className=" flex gap-2 items-center">
          {/* Botón Anterior */}
          <button
            onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded-md border ${
              currentPage === 1
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-zinc-800 hover:bg-zinc-700 text-white"
            }`}
          >
            &laquo; Anterior
          </button>

          {/* Botones de páginas */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-3 py-1 rounded-md border ${
                page === currentPage
                  ? "bg-blue-600 text-white"
                  : "border-white/20 text-gray-300"
              }`}
            >
              {page}
            </button>
          ))}

          {/* Botón Siguiente */}
          <button
            onClick={() =>
              currentPage < totalPages && handlePageChange(currentPage + 1)
            }
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded-md border ${
              currentPage === totalPages
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-zinc-800 hover:bg-zinc-700 text-white"
            }`}
          >
            Siguiente &raquo;
          </button>
        </div>
      </div>

      {/* Tabla de productos */}
      <div className="bg-zinc-900 rounded-2xl border border-white/10 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-zinc-800 text-gray-400">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Version</th>
              <th className="p-4">Description</th>
              <th className="p-4">Downloads</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-white/10">
                <td className="p-4">{product.name}</td>
                <td className="p-4">{product.version}</td>
                <td className="p-4">{product.description}</td>
                <td className="p-4">{product.downloads}</td>
                <td className="p-4 space-x-2">
                  <button
                    onClick={() => openModal(product)}
                    className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <AddProductModal
          onClose={closeModal}
          editingProduct={editingProduct}
        ></AddProductModal>
      )}
    </div>
  );
}
