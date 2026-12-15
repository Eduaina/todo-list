import { useState, useRef } from "react";
import TextInputWithLabel from "../../shared/TextInputWithLabel";
import { isValidTodoTitle, MAX_TODO_LENGTH } from "../../utils/todoValidation";

function TodoForm({ onAddTodo }) {
  const [workingTodoTitle, setWorkingTodoTitle] = useState("");
  const inputRef = useRef();

  const handleAddTodo = (event) => {
    event.preventDefault();
    onAddTodo(workingTodoTitle);
    setWorkingTodoTitle("");
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleAddTodo} className="todo-form">
      <TextInputWithLabel
        elementId="todoTitle"
        labelText="Todo"
        onChange={(event) => setWorkingTodoTitle(event.target.value)}
        ref={inputRef}
        value={workingTodoTitle}
        maxLength={MAX_TODO_LENGTH}
      />

      <button type="submit" disabled={!isValidTodoTitle(workingTodoTitle)}>
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;