import "./Home.css";

function Home(){

    return(

        <div className="home">

            <div className="home-container">

                <h1>Medicare Management System</h1>

                <h3>React + Spring Boot Full Stack Project</h3>

                <p>

                    Manage Doctors, Patients, Appointments, Billing and
                    Notifications through one integrated healthcare system.

                </p>

                <div className="features">

                    <div className="feature-card">

                        <h2>Doctor Management</h2>

                        <p>
                            Add, Update, Delete and View Doctors.
                        </p>

                    </div>

                    <div className="feature-card">

                        <h2>Appointment Booking</h2>

                        <p>
                            Book appointments with available doctors.
                        </p>

                    </div>

                    <div className="feature-card">

                        <h2>Payment System</h2>

                        <p>
                            Manage billing and payment status efficiently.
                        </p>

                    </div>

                </div>

                <button className="home-btn">

                    Explore System

                </button>

            </div>

        </div>

    );

}

export default Home;