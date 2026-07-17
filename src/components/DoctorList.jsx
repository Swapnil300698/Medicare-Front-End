import { useEffect, useState } from "react";
import DoctorService from "../services/DoctorService";

function DoctorList() {

    const [doctors, setDoctors] = useState([]);
    const [specialization, setSpecialization] = useState("");

    useEffect(() => {

        loadDoctors();

    }, []);

    const loadDoctors = () => {

        DoctorService.getAllDoctors()
            .then((res) => {

                setDoctors(res.data);

            })
            .catch((err) => {

                console.log(err);

            });

    };

    const filterDoctor = () => {

        if (specialization === "") {

            loadDoctors();

            return;

        }

        DoctorService.filterDoctor(specialization)

            .then((res) => {

                setDoctors(res.data);

            })
            .catch((err) => {

                console.log(err);

            });

    };

    return (

        <div className="container">

            <div className="table-card">

                <h2>Doctor List</h2>

                <div className="filter-box">

                    <select

                        value={specialization}

                        onChange={(e) =>
                            setSpecialization(e.target.value)
                        }

                    >

                        <option value="">All Doctors</option>

                        <option value="Cardiologist">
                            Cardiologist
                        </option>

                        <option value="Neurologist">
                            Neurologist
                        </option>

                        <option value="Dermatologist">
                            Dermatologist
                        </option>

                        <option value="Orthopedic">
                            Orthopedic
                        </option>

                        <option value="Pediatrician">
                            Pediatrician
                        </option>

                        <option value="ENT Specialist">
                            ENT Specialist
                        </option>

                        <option value="Gynecologist">
                            Gynecologist
                        </option>

                    </select>

                    <button
                        className="btn"
                        onClick={filterDoctor}
                    >

                        Search

                    </button>

                    <button
                        className="btn-delete"
                        onClick={() => {

                            setSpecialization("");

                            loadDoctors();

                        }}
                    >

                        Show All

                    </button>

                </div>

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Specialization</th>
                            <th>Experience</th>
                            <th>Fees</th>
                            <th>City</th>
                            <th>Description</th>
                            <th>Image</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            doctors.map((doctor) => (

                                <tr key={doctor.id}>

                                    <td>{doctor.id}</td>

                                    <td>{doctor.name}</td>

                                    <td>{doctor.specialization}</td>

                                    <td>{doctor.experience}</td>

                                    <td>₹ {doctor.fees}</td>

                                    <td>{doctor.city}</td>

                                    <td>{doctor.description}</td>

                                    <td>

                                        <img

                                            src={`/images/${doctor.image}`}

                                            alt={doctor.name}

                                            width="80"

                                            height="80"

                                            style={{

                                                borderRadius: "10px",
                                                objectFit: "cover"

                                            }}

                                        />

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default DoctorList;