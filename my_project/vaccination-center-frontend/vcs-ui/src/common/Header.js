
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-success">

            <div className="container-fluid">

                {/* LEFT SIDE TITLE */}
                <Link className="navbar-brand fw-bold" to="/">
                    Vaccination Center Management System
                </Link>

                {/* MOBILE MENU BUTTON */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* RIGHT SIDE LINKS */}
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">

                    <ul className="navbar-nav">

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/admin/login">
                                Admin
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/patient/login">
                                Patient
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/patient/registration">
                                Patient Register
                            </Link>
                        </li>

                    </ul>

                </div>

            </div>

        </nav>
    );
}
