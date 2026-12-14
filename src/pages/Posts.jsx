
import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    FileText,
    X,
} from "lucide-react";

import {
    getPosts,
    createPost,
    updatePost,
    deletePost,
} from "../services/api";

import PostForm from "../components/PostForm";

const STORAGE_KEY = "everestt_posts";

function Posts() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);

    const [notification, setNotification] = useState(null);

    // Guardar las publicaciones en LocalStorage
    const savePosts = (data) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setPosts(data);
    };

    // Cargar publicaciones
    useEffect(() => {
        const loadPosts = async () => {
            try {
                const data = await getPosts();

                const savedPosts = localStorage.getItem(STORAGE_KEY);

                if (savedPosts !== null) {
                    const parsedPosts = JSON.parse(savedPosts);

                    if (!Array.isArray(parsedPosts)) {
                        throw new Error("El almacenamiento local no es válido.");
                    }

                    setPosts(parsedPosts);
                } else {
                    setPosts(data);
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
                }

            } catch (err) {
                setError(
                    "No fue posible cargar las publicaciones. Verifica tu conexión."
                );
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadPosts();
    }, []);

    // Mostrar notificaciones
    const showNotification = (type, message) => {
        setNotification({ type, message });
    };

    // Abrir formulario para crear
    const handleCreate = () => {
        setSelectedPost(null);
        setShowForm(true);
    };

    // Abrir formulario para editar
    const handleEdit = (post) => {
        setSelectedPost(post);
        setShowForm(true);
    };

    // Crear o actualizar publicación
    const handleSubmit = async (formData) => {
        try {

            if (selectedPost) {

                const updated = await updatePost(
                    selectedPost.id,
                    formData
                );

                const updatedPost = {
                    ...selectedPost,
                    ...updated,
                    ...formData,
                };

                const newPosts = posts.map((post) =>
                    post.id === selectedPost.id ? updatedPost : post
                );

                savePosts(newPosts);

                showNotification(
                    "success",
                    "¡Publicación actualizada correctamente!"
                );

            } else {

                const newPost = await createPost({
                    ...formData,
                    userId: 1,
                });

                const postToSave = {
                    ...newPost,
                    ...formData,
                    userId: 1,
                };

                savePosts([postToSave, ...posts]);

                showNotification(
                    "success",
                    "¡Publicación creada correctamente!"
                );
            }

            setShowForm(false);
            setSelectedPost(null);

        } catch (err) {
            showNotification(
                "error",
                "No se pudo guardar la publicación."
            );
            console.error(err);
        }
    };

    // Eliminar publicación
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "¿Estás seguro de que deseas eliminar esta publicación?"
        );

        if (!confirmed) return;

        try {

            await deletePost(id);

            const newPosts = posts.filter((post) => post.id !== id);

            savePosts(newPosts);

            showNotification(
                "success",
                "¡Publicación eliminada correctamente!"
            );

        } catch (err) {
            showNotification(
                "error",
                "No se pudo eliminar la publicación."
            );
            console.error(err);
        }
    };

    // Filtrar publicaciones
    const filteredPosts = posts.filter((post) =>
        `${post.title} ${post.body}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <div className="message-state">
                <div className="loader"></div>
                <p>Cargando publicaciones...</p>
            </div>
        );
    }

    if (error && posts.length === 0) {
        return <div className="alert error">{error}</div>;
    }

    return (
        <div className="page-container">

            <header className="page-header">

                <div>
                    <span className="eyebrow">GESTIÓN DE CONTENIDO</span>
                    <h1>Publicaciones</h1>
                    <p>Administra todas las publicaciones de la plataforma.</p>
                </div>

                <button
                    className="button-primary"
                    onClick={handleCreate}
                >
                    <Plus size={19} />
                    Nueva publicación
                </button>

            </header>

            {notification && (
                <div className={`alert ${notification.type}`}>
                    <span>{notification.message}</span>

                    <button
                        onClick={() => setNotification(null)}
                        className="alert-close"
                    >
                        <X size={17} />
                    </button>
                </div>
            )}

            <section className="posts-toolbar">

                <div className="search-box">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Buscar publicaciones..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <span className="posts-counter">
                    {filteredPosts.length} publicaciones
                </span>

            </section>

            {filteredPosts.length === 0 ? (

                <div className="empty-state">
                    <FileText size={42} />
                    <h3>No hay publicaciones disponibles</h3>
                    <p>
                        {search
                            ? "No encontramos publicaciones que coincidan con tu búsqueda."
                            : "Todavía no existen publicaciones para mostrar."}
                    </p>
                </div>

            ) : (

                <section className="posts-grid">

                    {filteredPosts.map((post) => (

                        <article className="post-card" key={post.id}>

                            <div className="post-card-top">
                                <span className="post-id">
                                    PUBLICACIÓN #{post.id}
                                </span>

                                <span className="post-user">
                                    Usuario {post.userId}
                                </span>
                            </div>

                            <h3>{post.title}</h3>

                            <p>{post.body}</p>

                            <div className="post-actions">

                                <button
                                    className="edit-button"
                                    onClick={() => handleEdit(post)}
                                >
                                    <Pencil size={16} />
                                    Editar
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(post.id)}
                                >
                                    <Trash2 size={16} />
                                    Eliminar
                                </button>

                            </div>

                        </article>

                    ))}

                </section>

            )}

            {showForm && (
                <PostForm
                    post={selectedPost}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setSelectedPost(null);
                    }}
                />
            )}

        </div>
    );
}

export default Posts;
