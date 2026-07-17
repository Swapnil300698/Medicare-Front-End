import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/login");

    };

    return (

        <nav className="navbar">

            <div className="logo">

                Medicare<span>+</span>

            </div>

            <ul className="nav-links">

                <li><Link to="/">Home</Link></li>

                <li><Link to="/doctors">Doctors</Link></li>

                <li><Link to="/medicines">Medicines</Link></li>

                <li><Link to="/appointments">Appointments</Link></li>

                <li><Link to="/appointments/add">Book Appointment</Link></li>
                <li>

    <Link to="/myappointments">

        My Appointments

    </Link>

</li>

            </ul>

            {

                user ?

                <div className="user-section">

                    <span className="username">

                        Welcome, {user.name}

                    </span>

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >

                        Logout

                    </button>

                </div>

                :

                <Link
                    to="/login"
                    className="login-btn"
                >

                    Login

                </Link>

            }

        </nav>

    );

}

export default Navbar;