import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-green-950 text-white p-4 flex justify-center gap-10 shadow-md">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
        </nav>
    );
}

export default Navbar;