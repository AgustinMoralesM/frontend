import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css"
import FormularioLibro from "./components/FormularioLibro";
import ListaLibros from "./components/ListaLibros";

function App() {
  const [libros, setLibros] = useState([]);

  // useEffect se ejecuta al cargar la aplicación
  // Aquí pedimos al backend todos los libros guardados en MongoDB
  useEffect(() => {
    axios.get("http://localhost:4000/api/libros")
      .then(res => setLibros(res.data))
      .catch(err => console.error("Error cargando libros:", err));
  }, []);

  // Función para agregar un libro → llama al backend
  const agregarLibro = (libro) => {
    axios.post("http://localhost:4000/api/libros", libro)
      .then(res => setLibros([res.data, ...libros])) // Agregamos el nuevo libro al estado
      .catch(err => console.error("Error agregando libro:", err));
  };

  // Función para eliminar un libro → llama al backend
  const eliminarLibro = (id) => {
    axios.delete(`http://localhost:4000/api/libros/${id}`)
      .then(() => setLibros(libros.filter(l => l._id !== id))) // Filtramos el eliminado
      .catch(err => console.error("Error eliminando libro:", err));
  };

  return (
    <div>
      <h1>📚 Biblioteca</h1>
      <FormularioLibro onLibroAgregado={agregarLibro} />
      <ListaLibros libros={libros} onEliminar={eliminarLibro} />
    </div>
  );
}

export default App;
