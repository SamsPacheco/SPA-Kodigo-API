import React from "react";
import { useForm } from "react-hook-form";

export default function AccommodationForm({ onSubmit }) {
  const { register, handleSubmit, reset } = useForm();

  const handleFormSubmit = async (data) => {
    await onSubmit(data);
    reset(); // limpia formulario
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6 sm:w-full p-8">
      <h1 className="flex justify-start font bold text-xl">Nuevo Alojamiento</h1>

      {/* Nombre */}
      <div>
        <label className="text-lg flex items-start font-medium">Nombre</label>
        <input
          type="text"
          {...register("name", { required: true })}
          placeholder="Nombre del Alojamiento"
          className="input input-bordered w-full rounded-md p-3 border border-slate-600"
        />
      </div>

      {/* Dirección */}
      <div>
        <label className="text-lg flex items-start font-medium">Dirección</label>
        <input
          type="text"
          {...register("address", { required: true })}
          placeholder="Dirección del alojamiento"
          className="input input-bordered w-full p-3 rounded-md border border-slate-600"
        />
      </div>

      {/* Descripción */}
      <div>
        <label className="text-lg font-medium mb-2">Descripción</label>
        <textarea
          className="textarea textarea-bordered w-full pb-12 rounded-md border border-slate-600"
          placeholder="Descripcion"
          {...register("description", { required: true })}
        />
      </div>

      <div className="flex flex-row gap-4">
        <button
          type="reset"
          className="btn w-full bg-black text-white hover:bg-gray-900 rounded-md text-sm"
        >
          Reset
        </button>
        <button
          type="submit"
          className="btn w-full bg-black text-white hover:bg-gray-900 rounded-md text-xs py-2"
        >
          Guardar Cambios
        </button>
      </div>
    </form>
  );
}
