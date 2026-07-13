import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import './App.css';

function App() {
  const [items, setItems] = useState(() => {
    const datosGuardados = localStorage.getItem('items');
    return datosGuardados ? JSON.parse(datosGuardados) : [];
  });

  const [itemToEdit, setItemToEdit] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      setItems(items.map(item => item.id === itemToEdit.id ? { ...item, value } : item));
      setItemToEdit(null);
    } else {
      // Agregamos la propiedad 'completed' inicializada en false
      setItems([...items, { id: Date.now(), value, completed: false }]);
    }
  };

  const deleteItem = (id) => {
    // Confirmación antes de eliminar
    if (window.confirm("¿Estás seguro de que deseas eliminar este elemento?")) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const toggleComplete = (id) => {
    // Cambia el estado de completado
    setItems(items.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const deleteAll = () => {
    // Confirmación para borrar todo
    if (window.confirm("¿Estás seguro de que deseas borrar TODOS los elementos?")) {
      setItems([]);
    }
  };

  const editItem = (item) => {
    setItemToEdit(item);
  };

  // Filtramos los items según lo que se escriba en el buscador
  const filteredItems = items.filter(item =>
  item.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-card">
    <h1 className="app-title">CRUD con LocalStorage</h1>

    {/* Buscador */}
    <input
    type="text"
    placeholder="Buscar tarea..."
    className="form-input search-input"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    />

    <Form addOrUpdateItem={addOrUpdateItem} itemToEdit={itemToEdit} />

    <div className="info-bar">
    {/* Contador de elementos */}
    <p className="item-counter">Total: {items.length}</p>

    {/* Botón de borrar todo (solo se muestra si hay elementos) */}
    {items.length > 0 && (
      <button onClick={deleteAll} className="btn-action btn-delete-all">
      Borrar Todo
      </button>
    )}
    </div>

    <List
    items={filteredItems}
    deleteItem={deleteItem}
    editItem={editItem}
    toggleComplete={toggleComplete}
    />
    </div>
  );
}

export default App;
