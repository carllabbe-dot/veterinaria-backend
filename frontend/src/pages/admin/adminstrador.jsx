import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { citasService } from '../../services/citasService';

export function Administrador() {
  const navigate = useNavigate();
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [editando, setEditando] = useState(null);
  const [procesando, setProcesando] = useState(false);

  async function cargarCitas() {
    setError('');
    try { setCitas(await citasService.listar()); }
    catch (e) { setError(e.message); }
    finally { setCargando(false); }
  }
  useEffect(() => { cargarCitas(); }, []);

  async function eliminarCita(id) {
    if (!window.confirm('¿Eliminar esta cita?')) return;
    setProcesando(true);
    try { await citasService.eliminar(id); await cargarCitas(); }
    catch (e) { setError(e.message); }
    finally { setProcesando(false); }
  }
  async function guardarCambios(e) {
    e.preventDefault();
    setProcesando(true);
    try {
      await citasService.actualizar(editando.id, editando);
      setEditando(null);
      await cargarCitas();
    } catch (e) { setError(e.message); }
    finally { setProcesando(false); }
  }
  function cerrarSesion() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('correo');
    sessionStorage.removeItem('role');

    navigate('/inicio-sesion', { replace: true });
  }
  return <main className="container mt-5 mb-5">
    <h1>Administración de citas</h1>
    <p>Gestión CRUD de consultas de Veterinaria San Marcos.</p>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {cargando ? <p>Cargando citas...</p> :
      <div className="table-responsive"><table className="table table-striped align-middle">
        <thead><tr><th>ID</th><th>Dueño</th><th>Mascota</th><th>Tipo</th><th>Teléfono</th><th>Acciones</th></tr></thead>
        <tbody>{citas.map(cita => <tr key={cita.id}>
          <td>{cita.id}</td><td>{cita.nombreDuenio}</td><td>{cita.nombreMascota}</td><td>{cita.tipoMascota}</td><td>{cita.telefono}</td>
          <td><button disabled={procesando} className="btn btn-outline-primary btn-sm me-2" onClick={() => setEditando({...cita})}>Editar</button>
          <button disabled={procesando} className="btn btn-outline-danger btn-sm" onClick={() => eliminarCita(cita.id)}>Eliminar</button></td>
        </tr>)}</tbody>
      </table>{citas.length === 0 && <p>No hay citas registradas todavía.</p>}</div>}
    {editando && <form onSubmit={guardarCambios} className="card p-3 my-4">
      <h2 className="h5">Editar cita #{editando.id}</h2>
      {[['nombreDuenio','Nombre del dueño'],['nombreMascota','Nombre mascota'],['telefono','Teléfono'],['email','Correo electrónico'],['direccion','Dirección'],['comuna','Comuna'],['tipoMascota','Tipo de mascota']].map(([name,label]) =>
        <label className="mb-2" key={name}>{label}<input className="form-control" value={editando[name] || ''} onChange={e => setEditando({...editando,[name]:e.target.value})} required /></label>)}
      <div><button type="submit" className="btn btn-primary me-2" disabled={procesando}>Guardar cambios</button>
      <button type="button" className="btn btn-secondary" onClick={() => setEditando(null)}>Cancelar</button></div>
    </form>}
    <button className="btn btn-danger mt-4" onClick={cerrarSesion}>Cerrar sesión</button>
  </main>;
}
