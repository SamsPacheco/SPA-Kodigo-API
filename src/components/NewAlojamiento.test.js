import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AccommodationForm from "./AccommodationForm";

describe("AccommodationForm component", () => {
  it("renderiza los campos del formulario", () => {
    render(<AccommodationForm onSubmit={jest.fn()} />);

    expect(
      screen.getByPlaceholderText(/Nombre del Alojamiento/i)
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/Dirección del alojamiento/i)
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Descripcion/i)).toBeInTheDocument();
  });

  it("envía los datos correctamente al hacer submit", async () => {
    const mockSubmit = jest.fn();
    render(<AccommodationForm onSubmit={mockSubmit} />);

    // Rellenar campos
    fireEvent.change(screen.getByPlaceholderText(/Nombre del Alojamiento/i), {
      target: { value: "Hotel Test" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Dirección del alojamiento/i), {
      target: { value: "San Salvador" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Descripcion/i), {
      target: { value: "Un hotel de prueba" },
    });

    // Enviar formulario
    fireEvent.click(screen.getByRole("button", { name: /Guardar Cambios/i }));

    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        name: "Hotel Test",
        address: "San Salvador",
        description: "Un hotel de prueba",
      });
    });
  });
});
