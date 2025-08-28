const todoKey = "reactTodo";

export const getLocalStorageTodoData=()=> {
  const rawTodos= localStorage.getItem(todoKey);
    if(!rawTodos) return [];
    return JSON.parse(rawTodos);
}

export const setLocalStorageTodoData=(Task)=> {
  localStorage.setItem(todoKey, JSON.stringify(Task));
}