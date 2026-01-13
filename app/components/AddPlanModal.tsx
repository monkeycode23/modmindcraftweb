"use client";

import React, { useActionState, useState } from "react";
import { createPlanAction } from "@/app/actions/planes.action";

export default function AddPlanModal({ editingPlan, onClose }) {
  const [formData, setFormData] = useState({
    name: editingPlan?.name || "",
    description: editingPlan?.description || "",
    price: editingPlan?.price || 5.00,
    currency: editingPlan?.currency || "USD",
    periodDays: editingPlan?.periodDays || 30,
    isLifetime: editingPlan?.isLifetime || false,
    isRecurring: editingPlan?.isRecurring ?? true,
    trialDays: editingPlan?.trialDays || 0,
    maxDevices: editingPlan?.maxDevices || 20,
    maxProjects: editingPlan?.maxProjects || 10,
    maxRequests: editingPlan?.maxRequests || 2000,
    isActive: editingPlan?.isActive ?? true,
  });

  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await createPlanAction(prevState, formData);

      if(res.data){

        //addd to stre
      }
      return res;
    },
    { errors: {} }
  );

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-lg border border-white/10">
        <h2 className="text-2xl font-bold mb-6">
          {editingPlan ? "Editar Plan" : "Crear Plan"}
        </h2>

        <form action={formAction} className="flex flex-col gap-4">
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Nombre del plan"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-md bg-zinc-800 border border-white/10"
          />
          {Array.isArray(state?.errors?.name) && (
            <p className="text-sm text-red-500">{state.errors.name.join(", ")}</p>
          )}

          {/* Description */}
          <textarea
            name="description"
            placeholder="Descripción"
            value={formData.description}
            onChange={handleChange}
            className="p-3 rounded-md bg-zinc-800 border border-white/10"
          />

          {/* Price + Currency */}
          <div className="grid grid-cols-3 gap-3">
            <input
              type="number"
              step="0.01"
              name="price"
              placeholder="Precio"
              value={formData.price}
              onChange={handleChange}
              className="col-span-2 p-3 rounded-md bg-zinc-800 border border-white/10"
            />

            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="p-3 rounded-md bg-zinc-800 border border-white/10"
            >
              <option value="USD">USD</option>
              <option value="ARS">ARS</option>
              <option value="EUR">EUR</option>
            </select>
          </div>

          {/* Period */}
          {!formData.isLifetime && (
            <input
              type="number"
              name="periodDays"
              placeholder="Duración en días"
              value={formData.periodDays}
              onChange={handleChange}
              className="p-3 rounded-md bg-zinc-800 border border-white/10"
            />
          )}

          {/* Limits */}
          <div className="grid grid-cols-3 gap-3">
            <input
              type="number"
              name="maxDevices"
              placeholder="Dispositivos"
              value={formData.maxDevices}
              onChange={handleChange}
              className="p-3 rounded-md bg-zinc-800 border border-white/10"
            />
            <input
              type="number"
              name="maxProjects"
              placeholder="Proyectos"
              value={formData.maxProjects}
              onChange={handleChange}
              className="p-3 rounded-md bg-zinc-800 border border-white/10"
            />
            <input
              type="number"
              name="maxRequests"
              placeholder="Requests"
              value={formData.maxRequests}
              onChange={handleChange}
              className="p-3 rounded-md bg-zinc-800 border border-white/10"
            />
          </div>

          {/* Checkboxes */}
          <div className="grid grid-cols-2 gap-4 mt-2">
            {[
              { name: "isLifetime", label: "Lifetime" },
              { name: "isRecurring", label: "Recurring" },
              { name: "isActive", label: "Activo" },
            ].map((item) => (
              <label key={item.name} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name={item.name}
                  checked={formData[item.name]}
                  onChange={handleChange}
                  className="w-5 h-5 accent-blue-600"
                />
                <span className="text-gray-300">{item.label}</span>
              </label>
            ))}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/10"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
            >
              {isPending ? "Guardando..." : "Guardar Plan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
