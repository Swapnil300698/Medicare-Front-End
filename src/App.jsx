import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import DoctorList from "./components/DoctorList";
import AppointmentList from "./components/AppointmentList";
import AddAppointment from "./components/AddAppointment";
import MedicineList from "./components/MedicineList";
import Login from "./components/Login";
import MyAppointment from "./components/MyAppointment";
import OrderSuccess from "./components/OrderSuccess";
import Cart from "./components/Cart";
import AppointmentSuccess from "./components/AppointmentSuccess";

function App() {

    return (

        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route
                    path="/"
                    element={<Home />}
                />
                <Route
                    path="/doctors"
                    element={<DoctorList />}
                />
                <Route
                    path="/appointments"
                    element={<AppointmentList />}
                />
                <Route
                    path="/appointments/add"
                    element={<AddAppointment />}
                />
                <Route
                    path="/medicines"
                    element={<MedicineList />}
                />

             <Route path="/login" element={<Login />} />
             <Route path="/home" element={<Home />} />
             <Route path="/myappointments" element={<MyAppointment/>}/>
             <Route path="/ordersuccess" element={<OrderSuccess/>}/>
             <Route path="/cart" element={<Cart/>} />
            <Route path="/appointment-success" element={<AppointmentSuccess/>}/>
            </Routes>
            

        </BrowserRouter>

    );

}

export default App;