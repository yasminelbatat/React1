import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light" id="navbar">
            <div className="container">
                <a className="navbar-brand fw-bold fs-1 text-white" href="#">START FRAMEWORK</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <NavLink 
                                to="/about" 
                                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                            >
                                ABOUT
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink 
                                to="/portofolio" 
                                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                            >
                                PORTOFOLIO
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink 
                                to="/contact" 
                                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                            >
                                CONTACT
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
