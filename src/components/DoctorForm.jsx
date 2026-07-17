import { useEffect, useState } from "react";
import DoctorService from "../services/DoctorService";

function DoctorForm({ selectedDoctor, refreshDoctors, clearSelection }) {

    const [doctor, setDoctor] = useState({

        id: "",
        name: "",
        specialization: "",
        experience: "",
        fees: "",
        city: "",
        description: "",
        image: ""

    });

    useEffect(() => {

        if (selectedDoctor) {
            setDoctor(selectedDoctor);
        }

    }, [selectedDoctor]);

    const handleChange = (e) => {

        setDoctor({

            ...doctor,

            [e.target.name]: e.target.value

        });

    };

    const saveDoctor = () => {

        if (doctor.id) {

            DoctorService.updateDoctor(doctor.id, doctor)
                .then(() => {

                    alert("Doctor Updated Successfully");
                    resetForm();
                    refreshDoctors();
                })
                .catch((err) => console.log(err));

        } else {

            DoctorService.addDoctor(doctor)
                .then(() => {
                    alert("Doctor Added Successfully");
                    resetForm();
                    refreshDoctors();

                })
                .catch((err) => console.log(err));
        }

    };

    const resetForm = () => {
        setDoctor({
            id: "",
            name: "",
            specialization: "",
            experience: "",
            fees: "",
            city: "",
            description: "",
            image: ""

        });

        if (clearSelection) {
            clearSelection();
        }

    };

    return (

        <div className="form-card">

            <h2>

                {doctor.id ? "Update Doctor" : "Add Doctor"}

            </h2>

            <div className="form-group">

                <label>Name</label>

                <input
                    type="text"
                    name="name"
                    value={doctor.name}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Specialization</label>

                <input
                    type="text"
                    name="specialization"
                    value={doctor.specialization}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Experience</label>

                <input
                    type="number"
                    name="experience"
                    value={doctor.experience}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Fees</label>

                <input
                    type="number"
                    name="fees"
                    value={doctor.fees}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>City</label>

                <input
                    type="text"
                    name="city"
                    value={doctor.city}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">
                <label>Description</label>
                <input
                    type="text"
                    name="description"
                    value={doctor.description}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Image</label>

                <input
                    type="text"
                    name="image"
                    value={doctor.image}
                    onChange={handleChange}
                />

            </div>

            <button className="btn" onClick={saveDoctor}>

                {doctor.id ? "Update Doctor" : "Add Doctor"}

            </button>

            <br /><br />

            <button className="btn" onClick={resetForm}>

                Reset

            </button>

        </div>

    );

}

export default DoctorForm;