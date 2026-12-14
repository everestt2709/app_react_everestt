
import { NavLink } from "react-router-dom";
import {
    House,
    Users,
    FileText,
    Layers,
    Zap,
    Code2,
} from "lucide-react";

function Navbar() {
    return (
        <aside className="sidebar">

            <div className="brand">
                <div className="brand-icon">
                    <Layers size={25} />
                </div>

                <div>
                    <h2>EVERESTT</h2>
                    <span>Admin Dashboard</span>
                </div>
            </div>

            <div className="sidebar-label">
                MENÚ PRINCIPAL
            </div>

            <nav className="nav-menu">

                <NavLink to="/" end className="nav-link">
                    <House size={19} />
                    <span>Inicio</span>
                </NavLink>

                <NavLink to="/usuarios" className="nav-link">
                    <Users size={19} />
                    <span>Usuarios</span>
                </NavLink>

                <NavLink to="/publicaciones" className="nav-link">
                    <FileText size={19} />
                    <span>Publicaciones</span>
                </NavLink>

            </nav>

            <div className="sidebar-footer">
                <div className="footer-icon">
                    <Zap size={17} />
                </div>

                <div>
                    <strong>EVERESTT</strong>
                    <span>Gestion de Usuarios</span>
                </div>
            </div>

            <div className="sidebar-version">
                <Code2 size={13} />
                <span>Derechos reservados @everestt</span>
            </div>

        </aside>
    );
}

export default Navbar;
