import React from 'react';

function Item({ item, deleteItem, editItem, toggleComplete }) {
  return (
    <li className={`item-row ${item.completed ? 'item-completed' : ''}`}>
    {/* Checkbox para marcar como completado */}
    <input
    type="checkbox"
    className="checkbox-complete"
    checked={item.completed || false}
    onChange={() => toggleComplete(item.id)}
    />

    <span className="item-text" style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
    {item.value}
    </span>

    {/* Deshabilitar botón de editar si está completado (opcional pero recomendado) */}
    <button
    className="btn-action btn-edit"
    onClick={() => editItem(item)}
    disabled={item.completed}
    style={{ opacity: item.completed ? 0.5 : 1, cursor: item.completed ? 'not-allowed' : 'pointer' }}
    >
    Editar
    </button>
    <button className="btn-action btn-delete" onClick={() => deleteItem(item.id)}>
    Eliminar
    </button>
    </li>
  );
}

export default Item;
