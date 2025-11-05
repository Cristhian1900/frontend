import { useEffect, useState } from "react";
import API from "../api";

function TallerList() {
  const [talleres, setTalleres] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [form, setForm] = useState({ tema: "", fecha: "", duracion: "", ponente: "", tipo_taller: "" });
  const [selected, setSelected] = useState(null);

  const fetchTalleres = async () => {
    const res = await API.get("talleres/");
    setTalleres(res.data);
  };

  const fetchTipos = async () => {
    const res = await API.get("tipo_talleres/");
    setTipos(res.data);
  };

  useEffect(() => {
    fetchTalleres();
    fetchTipos();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selected) {
        await API.put(`talleres/${selected.id}/`, form);
      } else {
        await API.post("talleres/", form);
      }
      setForm({ tema: "", fecha: "", duracion: "", ponente: "", tipo_taller: "" });
      setSelected(null);
      fetchTalleres();
    } catch (error) {
      console.error(error);
      alert("Error al guardar el taller");
    }
  };

  const handleEdit = (t) => {
    setSelected(t);
    setForm({ tema: t.tema, fecha: t.fecha, duracion: t.duracion, ponente: t.ponente, tipo_taller: t.tipo_taller });
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Deseas eliminar este taller?")) {
      await API.delete(`talleres/${id}/`);
      fetchTalleres();
    }
  };

  return (
    <div style={{ display: "flex", gap: "30px" }}>
      <div style={{ flex: 1 }}>
        <h2>Talleres</h2>
        <ul>
          {talleres.map(t => (
            <li key={t.id}>
              <strong>{t.tema}</strong> — {t.ponente} ({t.fecha}) [Tipo: {t.tipo_taller_nombre}]
              <button onClick={() => handleEdit(t)}>Editar</button>
              <button onClick={() => handleDelete(t.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ flex: 1 }}>
        <h3>{selected ? "Editar Taller" : "Nuevo Taller"}</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" name="tema" placeholder="Tema" value={form.tema} onChange={handleChange} required />
          <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required />
          <input type="text" name="duracion" placeholder="Duración" value={form.duracion} onChange={handleChange} required />
          <input type="text" name="ponente" placeholder="Ponente" value={form.ponente} onChange={handleChange} required />
          <select name="tipo_taller" value={form.tipo_taller} onChange={handleChange} required>
            <option value="">Selecciona tipo</option>
            {tipos.map(tipo => (
              <option key={tipo.id} value={tipo.id}>{tipo.nombre}</option>
            ))}
          </select>
          <button type="submit">{selected ? "Actualizar" : "Guardar"}</button>
        </form>
      </div>
    </div>
  );
}

export default TallerList;
