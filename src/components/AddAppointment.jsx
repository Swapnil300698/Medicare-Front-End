import { useState } from "react";
import AppointmentService from "../services/AppointmentService";

function AddAppointment(){

    const[data,setData]=useState({

        appointmentDate:"",
        timeSlot:"",
        reason:"",
        status:"BOOKED",
        paymentStatus:"PENDING",

        user:{
            id:1
        },

        doctor:{
            id:1
        }

    });

    const changeData=(e)=>{

        setData({

            ...data,

            [e.target.name]:e.target.value

        });

    };

    const saveAppointment=()=>{

        AppointmentService.addAppointment(data)
        .then(()=>{

            alert("Appointment Booked Successfully");

        })
        .catch((err)=>{

            console.log(err);

        });

    };

    return(

        <div className="container">

            <div className="form-card">

                <h2>Book Appointment</h2>

                <div className="form-group">

                    <label>Appointment Date</label>

                    <input
                    type="date"
                    name="appointmentDate"
                    onChange={changeData}
                    />

                </div>

                <div className="form-group">

                    <label>Time Slot</label>

                    <input
                    type="text"
                    name="timeSlot"
                    placeholder="10:00 AM"
                    onChange={changeData}
                    />

                </div>

                <div className="form-group">

                    <label>Reason</label>

                    <input
                    type="text"
                    name="reason"
                    placeholder="Enter Reason"
                    onChange={changeData}
                    />

                </div>

                <button
                className="btn"
                onClick={saveAppointment}>

                    Book Appointment

                </button>

            </div>

        </div>

    );

}

export default AddAppointment;