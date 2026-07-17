import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [user, setUser] = useState({

        email: "",
        password: ""

    });

    const handleChange = (e) => {

        setUser({

            ...user,

            [e.target.name]: e.target.value

        });

    };

    const login = () => {

        axios.post("http://localhost:8080/api/users/login", user)

            .then((response) => {

                localStorage.setItem("user", JSON.stringify(response.data));

                alert("Login Successful");

                navigate("/");

            })

            .catch(() => {

                alert("Invalid Email or Password");

            });

    };

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>Medicare Login</h1>

                <p>

                    Welcome Back! Login to continue.

                </p>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={user.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={user.password}
                    onChange={handleChange}
                />

                <button onClick={login}>

                    Login

                </button>

            </div>

        </div>

    );

}

export default Login;