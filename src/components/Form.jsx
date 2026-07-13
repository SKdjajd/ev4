import React, { useState, useEffect } from 'react';

function Form({ addOrUpdateItem, itemToEdit }) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (itemToEdit) {
      setInputValue(itemToEdit.value);
    } else {
      setInputValue("");
    }
    setError(false);
  }, [itemToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validación: No permitir vacíos ni solo espacios
    if (!inputValue.trim()) {
      setError(true);
      return;
    }

    setError(false);
    addOrUpdateItem(inputValue);
    setInputValue("");
  };

  return (
    <form className="form-container-wrapper" onSubmit={handleSubmit}>
    <div className="form-container">
    <input
    className={`form-input ${error ? 'input-error' : ''}`}
    type="text"
    value={inputValue}
    onChange={(e) => {
      setInputValue(e.target.value);
      if (error) setError(false); // Quita el error al escribir
    }}
    placeholder="Escribe una tarea..."
    />
    <button className="btn-submit" type="submit">
    {itemToEdit ? 'Actualizar' : 'Agregar'}
    </button>
    </div>
    {/* Aviso visual al usuario si hay error */}
    {error && <span className="error-text">⚠️ El campo no puede estar vacío.</span>}
    </form>
  );
}

export default Form;
