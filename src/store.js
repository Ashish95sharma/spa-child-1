import { createDynamicStore } from "dynamic-mfe-state";

const GLOBAL_KEY = "__GLOBAL_MFE_STORE__";

function ensureStore() {
  if (!window[GLOBAL_KEY]) {
    window[GLOBAL_KEY] = createDynamicStore({});
  }
  return window[GLOBAL_KEY];
}

const TODOS_SLICE = "todos";

function todosReducer(state = { items: [] }, action) {
  switch (action.type) {
    case `${TODOS_SLICE}/add`:
      return { ...state, items: [...state.items, action.payload] };
    case `${TODOS_SLICE}/edit`:
      return {
        ...state,
        items: state.items.map((t) => (t.id === action.payload.id ? { ...t, text: action.payload.text } : t)),
      };
    default:
      return state;
  }
}

export const store = ensureStore();
store.addReducer(TODOS_SLICE, todosReducer);

export const actions = {
  addTodo(text) {
    return { type: `${TODOS_SLICE}/add`, payload: { id: `${Date.now()}` , text } };
  },
  editTodo(id, text) {
    return { type: `${TODOS_SLICE}/edit`, payload: { id, text } };
  },
};


