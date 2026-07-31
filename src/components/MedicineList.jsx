import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MedicineService from "../services/MedicineService";
import AddMedicine from "./AddMedicine";

function MedicineList() {

    const [medicines, setMedicines] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        loadMedicines();

    }, []);

    const loadMedicines = () => {

        MedicineService.getAllMedicines()
            .then((response) => {

                setMedicines(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    };

    const addToCart = (medicine) => {

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(medicine);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Medicine Added To Cart Successfully");

        navigate("/cart");

    };

    return (

        <div className="container">

            <AddMedicine refreshMedicines={loadMedicines} />

            <div className="table-card">

                <h2>Medicine List</h2>

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Manufacturer</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Description</th>
                            <th>Expiry Date</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            medicines.map((medicine) => (

                                <tr key={medicine.id}>

                                    <td>{medicine.id}</td>
                                    <td>{medicine.name}</td>
                                    <td>{medicine.category}</td>
                                    <td>{medicine.manufacturer}</td>
                                    <td>{medicine.price}</td>
                                    <td>{medicine.stock}</td>
                                    <td>{medicine.description}</td>
                                    <td>{medicine.expiryDate}</td>

                                    <td>

                                        <button
                                            className="btn-edit"
                                            onClick={() => addToCart(medicine)}
                                        >
                                            Add To Cart
                                        </button>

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

export default MedicineList;