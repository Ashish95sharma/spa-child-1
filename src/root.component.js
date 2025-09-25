import React from "react";
import { store, actions } from "./store";

export default function Root(props) {
  const [text, setText] = React.useState("");
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const unsub = store.subscribe(() => setCount((c) => c + 1));
    return () => unsub();
  }, []);

  const onAdd = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    store.dispatch(actions.addTodo(value));
    setText("");
  };

  const todos = store.getState().todos?.items ?? [];

  return (
    <section style={{ padding: 16, fontFamily: "sans-serif" }}>
      <h3>{props.name} - Add Todo</h3>
      <form onSubmit={onAdd}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New todo"
        />
        <button type="submit">Add</button>
      </form>
      <p style={{ opacity: 0.7 }}>Total: {todos.length}</p>
    </section>
  );
}
