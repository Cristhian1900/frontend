import { useState, useEffect } from "react";
import API from "../api";

function TipoTallerForm({ selected, onSave }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState(null);

  useEffect(() => {
    if (selected) {
      setNombre(selected.nombre);
      setDescripcion(selected.descripcion);
    } else {
      setNombre("");
      setDescripcion("");
      setImagen(null);
    }
  }, [selected]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("descripcion", descripcion);
    if (imagen) formData.append("imagen", imagen);

    try {
      if (selected) {
        await API.put(`tipo_talleres/${selected.id}/`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await API.post("tipo_talleres/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      onSave();
    } catch (error) {
      console.error(error.response?.data || error.message);
    alert("Error al guardar el taller: " + (error.response?.data || error.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{selected ? "Editar Tipo de Taller" : "Nuevo Tipo de Taller"}</h3>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <textarea
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        required
      ></textarea>
      <input type="file" onChange={(e) => setImagen(e.target.files[0])} />
      <button type="submit">{selected ? "Actualizar" : "Guardar"}</button>
    </form>
  );
}

export default TipoTallerForm;
