import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");

        alert("Berhasil logout");

        navigate("/login");

    };

    return (

        <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">

            {/* Logo / Title */}

            <h1 className="text-xl font-bold">
                Sistem Mahasiswa
            </h1>

            {/* Menu */}

            <div className="flex gap-6">

                <Link to="/home" className="hover:underline">
                    Home
                </Link>

                <Link to="/mahasiswa" className="hover:underline">
                    Mahasiswa
                </Link>

                <Link to="/about" className="hover:underline">
                    About
                </Link>

                <Link to="/contact" className="hover:underline">
                    Contact
                </Link>

            </div>

            {/* Logout */}

            <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
            >
                Logout
            </button>

        </nav>

    );

}