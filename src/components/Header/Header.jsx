import { NavLink } from "react-router-dom";
function Header() {
    return (
        <header className="website-header">
            <h2 className="text-2xl font-bold">My Website</h2>
            <nav className="flex items-center gap-6">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>

            </nav>
        </header>
    );
}
export default Header;