
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Building2, ArrowRight, Users as UsersIcon } from "lucide-react";

import { getUsers } from "../services/api";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const data = await getUsers();
                setUsers(data);
            } catch (err) {
                setError("No fue posible cargar los usuarios.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadUsers();
    }, []);

    if (loading) {
        return (
            <div className="message-state">
                <div className="loader"></div>
                <p>Cargando usuarios...</p>
            </div>
        );
    }

    if (error) {
        return <div className="alert error">{error}</div>;
    }

    return (
        <div className="page-container">

            <header className="page-header">
                <div>
                    <span className="eyebrow">GESTIÓN</span>
                    <h1>Usuarios</h1>
                    <p>Consulta la información de los usuarios registrados.</p>
                </div>

                <div className="header-status">
                    <UsersIcon size={17} />
                    {users.length} usuarios
                </div>
            </header>

            {users.length === 0 ? (
                <div className="empty-state">
                    <UsersIcon size={40} />
                    <h3>No hay usuarios disponibles</h3>
                    <p>No encontramos registros para mostrar.</p>
                </div>
            ) : (

                <section className="users-grid">

                    {users.map((user) => (

                        <article className="user-card" key={user.id}>

                            <div className="user-card-header">
                                <div className="avatar">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>

                                <span className="user-id">
                                    ID #{user.id}
                                </span>
                            </div>

                            <h3>{user.name}</h3>

                            <div className="user-information">
                                <Mail size={16} />
                                <span>{user.email}</span>
                            </div>

                            <div className="user-information">
                                <Building2 size={16} />
                                <span>{user.company.name}</span>
                            </div>

                            <Link
                                to={`/usuarios/${user.id}`}
                                className="card-action"
                            >
                                Ver publicaciones
                                <ArrowRight size={16} />
                            </Link>

                        </article>

                    ))}

                </section>

            )}

        </div>
    );
}

export default Users;
