import TextInputWithLabel from "@/shared/TextInputWithLabel";
import { useEditableTitle } from "@/hooks/useEditableTitle";
import { isValidTodoTitle, MAX_TODO_LENGTH } from "@/utils/todoValidation";

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo, onDeleteTodo }) {
  const {
    isEditing,
    workingTitle,
    startEditing,
    cancelEdit,
    updateTitle,
    finishEdit,
  } = useEditableTitle(todo.title);

  function handleUpdate(event) {
    if (!isEditing) return;
    event.preventDefault();
    if (!isValidTodoTitle(workingTitle)) return;
    const finalTitle = finishEdit();
    onUpdateTodo({ ...todo, title: finalTitle });
  }

  function handleEdit(event) {
    updateTitle(event.target.value);
  }

  return (
    <li className="todo-item">
      <form onSubmit={handleUpdate}>
        {isEditing ? (
          <>
            <TextInputWithLabel
              value={workingTitle}
              onChange={handleEdit}
              maxLength={MAX_TODO_LENGTH}
            />
            <button type="button" className="cancel-button" onClick={cancelEdit}>
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpdate}
              disabled={!isValidTodoTitle(workingTitle)}
            >
              Update
            </button>
          </>
        ) : (
          <>
            <label>
              <input
                type="checkbox"
                id={`checkbox${todo.id}`}
                checked={todo.isCompleted}
                onChange={() => onCompleteTodo(todo.id)}
                aria-label={`Mark "${todo.title}" as ${todo.isCompleted ? "not complete" : "complete"}`}
              />
            </label>
            <span
              className={todo.isCompleted ? "todo-title completed" : "todo-title"}
              role="button"
              tabIndex={0}
              onClick={startEditing}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  startEditing();
                }
              }}
            >
              {todo.title}
            </span>
            <button
              type="button"
              className="delete-button"
              onClick={() => onDeleteTodo(todo.id)}
              aria-label={`Delete "${todo.title}"`}
            >
              Delete
            </button>
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;