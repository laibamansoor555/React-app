import { useState } from "react";
function ThingsTodo() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  // Add new item
  function addItem() {
    if (item === "") return;
    const newItem = {
      text: item,
      completed: false,
      priority: false,
    };
    setItems([...items, newItem]);
    setItem("");
  }

  // Toggle complete
  function toggleComplete(index) {
    const newItems = [...items];
    newItems[index].completed = !newItems[index].completed;
    setItems(newItems);
  }

  // Delete item
  function deleteItem(index) {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  }

  // Toggle priority
  function togglePriority(index) {
    const newItems = [...items];
    newItems[index].priority = !newItems[index].priority;
    setItems(newItems);
  }

  return (
    <div className="todo-container">
      <h2 className="todo-heading">Things To Do Before Die</h2>

      <div className="todo-input">
        <input
          type="text"
          placeholder="Add a new thing..."
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <button onClick={addItem}>Add</button>
      </div>

      <ul className="todo-list">
        {items.map((todo, index) => (
          <li
            key={index}
            className={`todo-item ${todo.completed ? "completed" : ""} ${
              todo.priority ? "priority" : ""
            }`}
          >
            <span>{todo.text}</span>
            <div className="todo-actions">
              <button onClick={() => toggleComplete(index)}>✅</button>
              <button onClick={() => togglePriority(index)}>⭐</button>
              <button onClick={() => deleteItem(index)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ThingsTodo;
