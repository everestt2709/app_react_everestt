
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Users,
    FileText,
    ArrowRight,
    Activity,
    Globe,
} from "lucide-react";

import { getUsers, getPosts } from "../services/api";

function Home() {
    const [users, setUsers] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const [usersData, postsData] = await Promise.all([
                    getUsers(),
                    getPosts(),
                ]);

                setUsers(usersData);
                setPosts(postsData);
            } catch (error) {
                console.error("Error cargando dashboard:", error);
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    return (
        <div className="page-container">

            <header className="page-header">
                <div>
                    <span className="eyebrow">PANEL PRINCIPAL</span>
                    <h1>Bienvenido a Everestt</h1>
                    <p>
                        Administra usuarios y publicaciones desde un solo lugar.
                    </p>
                </div>

                <div className="header-status">
                    <Activity size={17} />
                    API conectada
                </div>
            </header>

            <section className="welcome-banner">
                <div>
                    <span>ADMINISTRACIÓN</span>
                    <h2>Todo tu contenido, organizado.</h2>
                    <p>
                        Consulta usuarios, gestiona publicaciones
                        y explora la información de JSONPlaceholder.
                    </p>

                    <Link to="/publicaciones" className="banner-button">
                        Explorar publicaciones
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div className="banner-decoration">
                    <Globe size={105} strokeWidth={1} />
                </div>
            </section>

            <section className="stats-grid">

                <div className="stat-card">
                    <div className="stat-icon blue">
                        <Users size={23} />
                    </div>
                    <span>Total de usuarios</span>
                    <h2>
                        {loading ? "..." : users.length}
                    </h2>
                    <small>Usuarios disponibles en la API</small>
                </div>

                <div className="stat-card">
                    <div className="stat-icon purple">
                        <FileText size={23} />
                    </div>
                    <span>Total de publicaciones</span>
                    <h2>
                        {loading ? "..." : posts.length}
                    </h2>
                    <small>Publicaciones disponibles en la API</small>
                </div>

            </section>

            <section className="section-heading">
                <div>
                    <h2>Accesos rápidos</h2>
                    <p>Selecciona el módulo que deseas administrar.</p>
                </div>
            </section>

            <section className="quick-grid">

                <Link to="/usuarios" className="quick-card">
                    <div className="quick-icon blue">
                        <Users size={25} />
                    </div>

                    <h3>Usuarios</h3>

                    <p>
                        Consulta los usuarios, sus correos
                        y sus empresas.
                    </p>

                    <span>
                        Ver usuarios <ArrowRight size={16} />
                    </span>
                </Link>

                <Link to="/publicaciones" className="quick-card">
                    <div className="quick-icon purple">
                        <FileText size={25} />
                    </div>

                    <h3>Publicaciones</h3>

                    <p>
                        Administra, crea, edita y elimina
                        publicaciones.
                    </p>

                    <span>
                        Ver publicaciones <ArrowRight size={16} />
                    </span>
                </Link>

            </section>

        </div>
    );
}

export default Home;
