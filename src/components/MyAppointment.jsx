import { useEffect, useState } from "react";
import AppointmentService from "../services/AppointmentService";
import "./MyAppointment.css";

function MyAppointment(){

    const [appointments,setAppointments]=useState([]);

    const user=JSON.parse(localStorage.getItem("user"));

    useEffect(()=>{

        if(user){

            AppointmentService.getMyAppointments(user.id)

            .then((res)=>{

                setAppointments(res.data);

            })

            .catch((err)=>{

                console.log(err);

            });

        }

    },[]);

    return(
        <div className="container">
            <h2 className="title">
                My Appointments
            </h2>
            <div className="card-container">
                {
                    appointments.map((a)=>(
                        <div className="appointment-card" key={a.id}>
                            <img
                                src={a.doctor.image.startsWith("http") ? a.doctor.image : `/images/${a.doctor.image}`}

                                alt={a.doctor.name}

                                className="doctor-image"

                            />

                            <h3>{a.doctor.name}</h3>

                            <p><b>Specialization :</b> {a.doctor.specialization}</p>

                            <p><b>Date :</b> {a.appointmentDate}</p>

                            <p><b>Time :</b> {a.timeSlot}</p>

                            <p><b>Reason :</b> {a.reason}</p>

                            <p><b>Status :</b> {a.status}</p>

                            <p><b>Payment :</b> {a.paymentStatus}</p>

                            <p><b>Bill :</b> ₹ {a.billAmount ?? "Not Generated"}</p>

                            <p><b>Mode :</b> {a.paymentMode ?? "Pending"}</p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default MyAppointment;