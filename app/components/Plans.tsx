"use client"

import { useState } from "react";
import AddPlanModal from "./AddPlanModal";
import Pagination from "./Pagination";
import PlanCard from "./PlanCard";

export default function AdminPlanes({ planes,page,totalPages }) {

     const [showModal, setShowModal] = useState(false);
  const handleView = (plan) => {
    console.log("Ver", plan);
  };

  const handleEdit = (plan) => {
    console.log("Editar", plan);
  };

  const handleDelete = (plan) => {
    if (!confirm(`Eliminar el plan "${plan.name}"?`)) return;
    console.log("Eliminar", plan);
  };

   const openModal = (product = null) => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

    // Cambia según prefieras
    const [filterName, setFilterName] = useState("");
  
  return (
   
 <div>
      {/* Botón Agregar Producto */}
      <button
        onClick={() => openModal()}
        className="mb-4 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-xl font-semibold"
      >
        Add Plan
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
       <Pagination
       currentPage={page} 
       totalPages={totalPages}
       onChangePage={
        (page)=>{
            //redirect

        }
       }
       ></Pagination>
      </div>

      {/* Tabla de productos */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {planes.map((plan) => (
        <PlanCard
          key={plan.id}
          plan={plan}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
      {/* Modal */}
      {showModal && (
        <AddPlanModal
          onClose={closeModal}
         
        ></AddPlanModal>
      )}
    </div>
  );
}


