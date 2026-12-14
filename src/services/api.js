
import axios from "axios";

// Instancia principal de Axios
const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    headers: {
        "Content-Type": "application/json",
    },
});

// Obtener todos los usuarios
export const getUsers = async () => {
    const response = await api.get("/users");
    return response.data;
};

// Obtener un usuario por ID
export const getUserById = async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
};

// Obtener todas las publicaciones
export const getPosts = async () => {
    const response = await api.get("/posts");
    return response.data;
};

// Obtener publicaciones de un usuario
export const getPostsByUser = async (userId) => {
    const response = await api.get(`/users/${userId}/posts`);
    return response.data;
};

// Crear una publicación
export const createPost = async (post) => {
    const response = await api.post("/posts", post);
    return response.data;
};

// Editar una publicación
export const updatePost = async (id, post) => {
    const response = await api.patch(`/posts/${id}`, post);
    return response.data;
};

// Eliminar una publicación
export const deletePost = async (id) => {
    const response = await api.delete(`/posts/${id}`);
    return response.data;
};

export default api;
