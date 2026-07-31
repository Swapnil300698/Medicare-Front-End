import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const [loginType, setLoginType] = useState("user");
    const [data, setData] = useState({
        email: "",
        name: "",
        password: ""
    });

    const handleChange = (e) => {

        setData({

            ...data,

            [e.target.name]: e.target.value

        });

    };

    const login = () => {

        if (loginType === "user") {

            axios.post("http://localhost:8080/api/users/login", {

                email: data.email,
                password: data.password

            })

            .then((res) => {

                localStorage.setItem("user", JSON.stringify(res.data));

                alert("User Login Successful");

                navigate("/");

            })

            .catch(() => {

                alert("Invalid User Credentials");

            });

        }

        else {

            axios.post("http://localhost:8080/api/patients/login", {

                name: data.name,
                password: data.password

            })

            .then((res) => {

                localStorage.setItem("patient", JSON.stringify(res.data));

                alert("Patient Login Successful");

                navigate("/");

            })

            .catch(() => {

                alert("Invalid Patient Credentials");

            });

        }

    };

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>Medicare Login</h1>

                <p>Select Login Type</p>

                <div className="login-option">

                    <label>

                        <input

                            type="radio"

                            value="user"

                            checked={loginType === "user"}

                            onChange={(e) => setLoginType(e.target.value)}

                        />

                        User

                    </label>

                    <label>

                        <input

                            type="radio"

                            value="patient"

                            checked={loginType === "patient"}

                            onChange={(e) => setLoginType(e.target.value)}

                        />

                        Patient

                    </label>

                </div>

                {

                    loginType === "user" ?

                    <input

                        type="email"

                        name="email"

                        placeholder="Enter Email"

                        value={data.email}

                        onChange={handleChange}

                    />

                    :

                    <input

                        type="text"

                        name="name"

                        placeholder="Enter Patient Name"

                        value={data.name}

                        onChange={handleChange}

                    />

                }

                <input

                    type="password"

                    name="password"

                    placeholder="Enter Password"

                    value={data.password}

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