"use client";

import { useState } from "react";
import { MoreVertical } from "lucide-react";

export default function PlanCard({ plan, onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative rounded-2xl border bg-white shadow-sm p-5 hover:shadow-md transition">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{plan.name}</h3>
          <p className="text-sm text-gray-500">{plan.description}</p>
        </div>

        {/* Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <MoreVertical size={18} />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-36 rounded-xl border bg-white shadow-lg z-10">
              <button
                onClick={() => {
                  setOpen(false);
                  onView(plan);
                }}
                className="w-full px-4 py-2 text-sm text-left hover:bg-gray-50"
              >
                Ver
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onEdit(plan);
                }}
                className="w-full px-4 py-2 text-sm text-left hover:bg-gray-50"
              >
                Editar
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onDelete(plan);
                }}
                className="w-full px-4 py-2 text-sm text-left text-red-600 hover:bg-red-50"
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="text-gray-500">Precio</span>
          <p className="font-medium">
            {plan.currency} {plan.price}
          </p>
        </div>

        <div>
          <span className="text-gray-500">Duración</span>
          <p className="font-medium">
            {plan.isLifetime ? "Lifetime" : `${plan.periodDays} días`}
          </p>
        </div>

        <div>
          <span className="text-gray-500">Dispositivos</span>
          <p className="font-medium">{plan.maxDevices}</p>
        </div>

        <div>
          <span className="text-gray-500">Popularidad</span>
          <p className="font-medium">{plan.popularity}</p>
        </div>
      </div>

      {/* Status */}
      <div className="mt-4">
        {plan.isActive ? (
          <span className="inline-block px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
            Activo
          </span>
        ) : (
          <span className="inline-block px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
            Inactivo
          </span>
        )}
      </div>
    </div>
  );
}
