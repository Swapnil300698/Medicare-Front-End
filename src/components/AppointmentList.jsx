import { useEffect,useState } from "react";
import AppointmentService from "../services/AppointmentService";

function AppointmentList(){

    const[appointments,setAppointments]=useState([]);

    useEffect(()=>{

        AppointmentService.getAllAppointments()
        .then((res)=>{

            setAppointments(res.data);

        })
        .catch((err)=>{

            console.log(err);

        });

    },[]);

    return(

        <div className="container">

            <div className="table-card">

                <h2>Appointment Details</h2>

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Patient</th>
                            <th>Doctor</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                            <th>Payment</th>
                            <th>Bill</th>

                        </tr>

                    </thead>
                    <tbody>
                        {
                            appointments.map((a)=>(
                                <tr key={a.id}>
                                    <td>{a.id}</td>
                                    <td>{a.user?.name}</td>
                                    <td>{a.doctor?.name}</td>
                                    <td>{a.appointmentDate}</td>
                                    <td>{a.timeSlot}</td>
                                    <td>{a.status}</td>
                                    <td>{a.paymentStatus}</td>
                                    <td>{a.billAmount}</td>
                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default AppointmentList;