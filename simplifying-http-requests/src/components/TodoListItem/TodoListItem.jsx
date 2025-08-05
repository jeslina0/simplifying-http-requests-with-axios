export function TodoListItem({ todo, onUpdate, onDelete }) {
  return (
    <li>
      <span>{todo.title}</span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}
  