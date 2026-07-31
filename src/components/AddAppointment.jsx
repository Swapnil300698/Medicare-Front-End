import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentService from "../services/AppointmentService";

function AddAppointment() {

    const navigate = useNavigate();

    const [data, setData] = useState({

        appointmentDate: "",
        timeSlot: "",
        reason: "",
        status: "BOOKED",
        paymentStatus: "PENDING",

        user: {
            id: 1
        },

        doctor: {
            id: 1
        }

    });

    const changeData = (e) => {

        setData({

            ...data,

            [e.target.name]: e.target.value

        });

    };

    const saveAppointment = () => {

        AppointmentService.addAppointment(data)

            .then((res) => {

                alert("Appointment Booked Successfully");

                navigate("/appointment-success", {

                    state: res.data

                });

            })

            .catch((err) => {

                console.log(err);

                alert("Failed to Book Appointment");

            });

    };

    return (

        <div className="container">

            <div className="form-card">

                <h2>Book Appointment</h2>

                <div className="form-group">

                    <label>Appointment Date</label>

                    <input
                        type="date"
                        name="appointmentDate"
                        value={data.appointmentDate}
                        onChange={changeData}
                    />

                </div>

                <div className="form-group">

                    <label>Time Slot</label>

                    <input
                        type="text"
                        name="timeSlot"
                        placeholder="10:00 AM"
                        value={data.timeSlot}
                        onChange={changeData}
                    />

                </div>

                <div className="form-group">

                    <label>Reason</label>

                    <input
                        type="text"
                        name="reason"
                        placeholder="Enter Reason"
                        value={data.reason}
                        onChange={changeData}
                    />

                </div>

                <button
                    className="btn"
                    onClick={saveAppointment}
                >

                    Book Appointment

                </button>

            </div>

        </div>

    );

}

export default AddAppointment;