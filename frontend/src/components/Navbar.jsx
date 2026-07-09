import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

        navigate("/");

    };

    return (

        <nav className="navbar">

            {/* Left Side */}

            <div className="navbar-left">

                <h2 className="logo">
                    MAGNUS
                </h2>

            </div>

            {/* Right Side */}

            <div className="navbar-right">

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;