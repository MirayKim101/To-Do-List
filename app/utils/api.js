export const API_BASE_URL = "http://127.0.0.1:8000/api";

export const ENDPOINTS = {
    todos: {
        all: `${API_BASE_URL}/allTodolist`,
        delete: (id) => `${API_BASE_URL}/todolist/${id}`,
        create: `${API_BASE_URL}/createTask/`,
        deleteAll: `${API_BASE_URL}/todolistDeleteAll`,
    },
};