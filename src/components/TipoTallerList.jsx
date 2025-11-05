import { useEffect, useState } from "react";
import API from "../api";

function TipoTallerList() {
  const [tipos, setTipos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ nombre: "", descripcion: "", imagen: null });

  // Traer tipos de talleres
  const fetchTipos = async () => {
    try {
      const res = await API.get("tipo_talleres/");
      setTipos(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { fetchTipos(); }, []);

  const handleChange = (e) => {
    if(e.target.name === "imagen") {
      setForm({ ...form, imagen: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("nombre", form.nombre);
    data.append("descripcion", form.descripcion);
    if (form.imagen) data.append("imagen", form.imagen);

    try {
      if (selected) {
        await API.put(`tipo_talleres/${selected.id}/`, data, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      } else {
        await API.post("tipo_talleres/", data, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      }
      setForm({ nombre: "", descripcion: "", imagen: null });
      setSelected(null);
      fetchTipos();
    } catch (error) {
      console.error(error);
      alert("Error al guardar el tipo de taller");
    }
  };

  const handleEdit = (tipo) => {
    setSelected(tipo);
    setForm({ nombre: tipo.nombre, descripcion: tipo.descripcion, imagen: null });
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Deseas eliminar este tipo de taller?")) {
      await API.delete(`tipo_talleres/${id}/`);
      fetchTipos();
    }
  };

  return (
    <div style={{ display: "flex", gap: "30px" }}>
      <div style={{ flex: 1 }}>
        <h2>Tipos de Taller</h2>
        {tipos.map(tipo => (
          <div key={tipo.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <h3>{tipo.nombre}</h3>
            <p>{tipo.descripcion}</p>
            {tipo.imagen && <img src={tipo.imagen} alt={tipo.nombre} width="100" />}
            <div>
              <button onClick={() => handleEdit(tipo)}>Editar</button>
              <button onClick={() => handleDelete(tipo.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }}>
        <h3>{selected ? "Editar Tipo de Taller" : "Nuevo Tipo de Taller"}</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
          <textarea name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} required />
          <input type="file" name="imagen" onChange={handleChange} />
          <button type="submit">{selected ? "Actualizar" : "Guardar"}</button>
        </form>
      </div>
    </div>
  );
}

export default TipoTallerList;
