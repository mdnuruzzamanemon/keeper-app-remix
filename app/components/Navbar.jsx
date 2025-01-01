import {NavLink} from "@remix-run/react";
export default function Navbar() {

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <i className="fas fa-sticky-note"></i>
                <NavLink to="/">Keeper</NavLink>
            </div>
            <div className="nav-links">
                <NavLink to="/login" className="login-btn">Login</NavLink>
            </div>
        </nav>
    );
}