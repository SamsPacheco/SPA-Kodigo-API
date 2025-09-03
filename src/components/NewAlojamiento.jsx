import React from "react";
import { CirclePlus } from "lucide-react";
import { createAccommodation } from "../services/accommodationService";
import Swal from "sweetalert2";
import AccommodationForm from "./AccommodationForm";

export default function NewAlojamiento({ onRefresh }) {
  const onSubmit = async (data) => {
    try {
      await createAccommodation(data);
      await onRefresh();
      Swal.fire("Éxito", "Alojamiento registrado correctamente", "success");
      document.getElementById("my_modal_4").close(); // cerrar modal
    } catch (error) {
      console.error("Error al guardar alojamiento:", error);
      const message =
        error.response?.data?.message || "No se pudo registrar el alojamiento";
      Swal.fire("Error", message, "error");
    }
  };

  return (
    <>
      <button
        className="btn flex gap-2 items-center text-white p-2 rounded-md"
        onClick={() => document.getElementById("my_modal_4").showModal()}
      >
        <CirclePlus /> Nuevo Alojamiento
      </button>

      <dialog
        id="my_modal_4"
        className="modal backdrop:bg-slate-50/65 rounded-lg lg:w-3/12 shadow-xl sm:w-10/12"
      >
        <div className="modal-box flex justify-center items-center">
          <AccommodationForm onSubmit={onSubmit} />
        </div>
      </dialog>
    </>
  );
}
