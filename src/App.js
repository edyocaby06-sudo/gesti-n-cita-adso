import React, { useState } from 'react';
// Importación de tu logo personalizado
import miLogoImg from './milogo.jpeg';

// --- MÓDULO 1: Formulario de Registro de Citas ---
const FormularioCitas = ({ agregarCita }) => {
  const [nuevaCita, setNuevaCita] = useState({ nombre: '', correo: '', fecha: '', hora: '' });

  const enviarFormulario = (e) => {
    e.preventDefault();
    agregarCita(nuevaCita);
    setNuevaCita({ nombre: '', correo: '', fecha: '', hora: '' });
  };

  return (
    <div style={styles.card}>
      <h3>Agendar Nueva Cita</h3>
      <form onSubmit={enviarFormulario} style={styles.form}>
        <input 
          type="text" 
          placeholder="Nombre del Usuario" 
          required 
          value={nuevaCita.nombre}
          onChange={(e) => setNuevaCita({...nuevaCita, nombre: e.target.value})} 
        />
        
        <input 
          type="email" 
          placeholder="Correo electrónico" 
          required 
          value={nuevaCita.correo}
          onChange={(e) => setNuevaCita({...nuevaCita, correo: e.target.value})} 
        />
        
        <div style={{display: 'flex', gap: '10px'}}>
          <input 
            type="date" 
            required 
            value={nuevaCita.fecha} 
            style={{flex: 1}}
            onChange={(e) => setNuevaCita({...nuevaCita, fecha: e.target.value})} 
          />
          <input 
            type="time" 
            required 
            value={nuevaCita.hora} 
            style={{flex: 1}}
            onChange={(e) => setNuevaCita({...nuevaCita, hora: e.target.value})} 
          />
        </div>
        
        <button type="submit" style={styles.btnCrear}>Registrar Cita</button>
      </form>
    </div>
  );
};

// --- MÓDULO 2: Gestión y Listado ---
function App() {
  const [citas, setCitas] = useState([]);

  const agregarCita = (cita) => setCitas([...citas, cita]);

  const eliminarCita = (id) => {
    const filtradas = citas.filter((_, index) => index !== id);
    setCitas(filtradas);
  };

  return (
    <div style={styles.container}>
      {/* Logo centrado arriba del título */}
      <img src={miLogoImg} alt="Logo" style={styles.logo} />

      <h1 style={{color: '#2c3e50', textAlign: 'center'}}>Gestión de Citas - ADSO</h1>
      <hr />
      
      <FormularioCitas agregarCita={agregarCita} />

      <h3 style={{marginTop: '30px'}}>Usuarios Agendados</h3>
      
      {citas.length === 0 ? (
        <p>No hay registros de usuarios.</p>
      ) : (
        citas.map((c, index) => (
          <div key={index} style={styles.citaCard}>
            <p><strong>Usuario:</strong> {c.nombre}</p>
            <p><strong>Contacto:</strong> {c.correo}</p>
            <p><strong>Fecha/Hora:</strong> {c.fecha} - {c.hora}</p>
            <button onClick={() => eliminarCita(index)} style={styles.btnBorrar}>
              Cancelar Cita
            </button>
          </div>
        ))
      )}
    </div>
  );
}

// --- ESTILOS ---
const styles = {
  container: { padding: '20px', maxWidth: '500px', margin: '0 auto', fontFamily: 'Arial' },
  logo: { width: '120px', display: 'block', margin: '0 auto 20px auto', borderRadius: '10px' },
  card: { background: '#f4f7f6', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  citaCard: { borderLeft: '5px solid #3498db', background: '#fff', padding: '15px', marginBottom: '10px', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  btnCrear: { padding: '10px', background: '#27ae60', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold', borderRadius: '5px' },
  btnBorrar: { padding: '5px 10px', background: '#e74c3c', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '3px' }
};

export default App;