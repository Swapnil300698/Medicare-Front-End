import { useLocation, useNavigate } from "react-router-dom";
import "./AppointmentSuccess.css";

function AppointmentSuccess() {

    const location = useLocation();
    const navigate = useNavigate();

    const appointment = location.state;

    // If user opens this page directly
    if (!appointment) {

        return (

            <div className="success-container">

                <div className="success-card">

                    <div className="success-icon">❌</div>

                    <h1>No Appointment Found</h1>

                    <p className="success-msg">
                        Please book an appointment first.
                    </p>

                    <button
                        className="home-btn"
                        onClick={() => navigate("/")}
                    >
                        Go Home
                    </button>

                </div>

            </div>

        );

    }

    return (

        <div className="success-container">

            <div className="success-card">

                <div className="success-icon">

                    ✅

                </div>

                <h1>Appointment Confirmed</h1>

                <p className="success-msg">

                    Your appointment has been booked successfully.

                </p>

                <div className="details">

                    <div className="row">
                        <span>Patient Name</span>
                        <strong>Rahul Sharma</strong>
                    </div>

                    <div className="row">
                        <span>Doctor Name</span>
                        <strong>Dr. Amit Patil</strong>
                    </div>

                    <div className="row">
                        <span>Appointment Date</span>
                        <strong>{appointment.appointmentDate}</strong>
                    </div>

                    <div className="row">
                        <span>Time Slot</span>
                        <strong>{appointment.timeSlot}</strong>
                    </div>

                    <div className="row">
                        <span>Payment Status</span>
                        <strong>{appointment.paymentStatus}</strong>
                    </div>

                    <div className="row">
                        <span>Appointment Status</span>
                        <strong>{appointment.status}</strong>
                    </div>

                </div>

                <button
                    className="home-btn"
                    onClick={() => navigate("/")}
                >

                    Back To Home

                </button>

            </div>

        </div>

    );

}

export default AppointmentSuccess;