
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    Mail,
    Building2,
    FileText,
} from "lucide-react";

import {
    getUserById,
    getPostsByUser,
} from "../services/api";

function UserDetail() {

    const { id } = useParams();

    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadUserDetails = async () => {

            setLoading(true);
            setError("");

            try {

                const [userData, postsData] = await Promise.all([
                    getUserById(id),
                    getPostsByUser(id),
                ]);

                if (!userData || !userData.id) {
                    throw new Error("Usuario no encontrado.");
                }

                setUser(userData);

                const savedPosts = localStorage.getItem("everestt_posts");

                if (savedPosts !== null) {
                    const localPosts = JSON.parse(savedPosts);

                    setPosts(
                        localPosts.filter(
                            (post) => post.userId === Number(id)
                        )
                    );
                } else {
                    setPosts(postsData);
                }

            } catch (err) {

                setError(
                    "No fue posible encontrar la información del usuario."
                );

                console.error(err);

            } finally {
                setLoading(false);
            }

        };

        loadUserDetails();

    }, [id]);

    if (loading) {
        return (
            <div className="message-state">
                <div className="loader"></div>
                <p>Cargando información del usuario...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-container">
                <div className="alert error">{error}</div>

                <Link to="/usuarios" className="back-link">
                    <ArrowLeft size={17} />
                    Volver a usuarios
                </Link>
            </div>
        );
    }

    return (
        <div className="page-container">

            <Link to="/usuarios" className="back-link">
                <ArrowLeft size={17} />
                Volver a usuarios
            </Link>

            <header className="page-header detail-header">
                <div>
                    <span className="eyebrow">PERFIL DE USUARIO</span>
                    <h1>{user.name}</h1>
                    <p>Información y publicaciones del usuario seleccionado.</p>
                </div>

                <div className="avatar large-avatar">
                    {user.name.charAt(0).toUpperCase()}
                </div>
            </header>

            <section className="profile-card">

                <h2>Información personal</h2>

                <div className="profile-information">

                    <div>
                        <Mail size={19} />
                        <span>
                            <small>Correo electrónico</small>
                            <strong>{user.email}</strong>
                        </span>
                    </div>

                    <div>
                        <Building2 size={19} />
                        <span>
                            <small>Empresa</small>
                            <strong>{user.company.name}</strong>
                        </span>
                    </div>

                </div>

            </section>

            <section className="section-heading">
                <div>
                    <h2>Publicaciones del usuario</h2>
                    <p>Contenido publicado por {user.name}.</p>
                </div>

                <span className="posts-counter">
                    {posts.length} publicaciones
                </span>
            </section>

            {posts.length === 0 ? (

                <div className="empty-state">
                    <FileText size={42} />
                    <h3>Sin publicaciones disponibles</h3>
                    <p>
                        Este usuario todavía no tiene publicaciones registradas.
                    </p>
                </div>

            ) : (

                <section className="posts-grid">

                    {posts.map((post) => (

                        <article className="post-card" key={post.id}>

                            <div className="post-card-top">
                                <span className="post-id">
                                    PUBLICACIÓN #{post.id}
                                </span>
                            </div>

                            <h3>{post.title}</h3>

                            <p>{post.body}</p>

                        </article>

                    ))}

                </section>

            )}

        </div>
    );
}

export default UserDetail;
