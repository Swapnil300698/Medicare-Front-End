import { useState } from "react";
import MedicineService from "../services/MedicineService";

function AddMedicine({ refreshMedicines }) {

    const [medicine, setMedicine] = useState({

        name: "",
        category: "",
        manufacturer: "",
        price: "",
        stock: "",
        description: "",
        expiryDate: ""

    });

    const handleChange = (e) => {

        setMedicine({

            ...medicine,

            [e.target.name]: e.target.value

        });

    };

    const saveMedicine = () => {

        MedicineService.addMedicine(medicine)
            .then(() => {

                alert("Medicine Added Successfully");

                setMedicine({

                    name: "",
                    category: "",
                    manufacturer: "",
                    price: "",
                    stock: "",
                    description: "",
                    expiryDate: ""

                });

                if (refreshMedicines) {
                    refreshMedicines();
                }

            })
            .catch((err) => {

                console.log(err);

            });

    };

    return (

        <div className="form-card">

            <h2>Add Medicine</h2>

            <div className="form-group">

                <label>Medicine Name</label>

                <input
                    type="text"
                    name="name"
                    value={medicine.name}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Category</label>

                <input
                    type="text"
                    name="category"
                    value={medicine.category}
                    onChange={handleChange}
                />
            </div>
            <div className="form-group">

                <label>Manufacturer</label>

                <input
                    type="text"
                    name="manufacturer"
                    value={medicine.manufacturer}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Price</label>

                <input
                    type="number"
                    name="price"
                    value={medicine.price}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Stock</label>

                <input
                    type="number"
                    name="stock"
                    value={medicine.stock}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Description</label>

                <input
                    type="text"
                    name="description"
                    value={medicine.description}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Expiry Date</label>

                <input
                    type="date"
                    name="expiryDate"
                    value={medicine.expiryDate}
                    onChange={handleChange}
                />

            </div>

            <button
                className="btn"
                onClick={saveMedicine}
            >
                Add Medicine
            </button>

        </div>

    );

}

export default AddMedicine;