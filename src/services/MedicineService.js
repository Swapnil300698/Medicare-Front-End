import axios from "axios";

const API_URL = "http://localhost:8080/api/medicines";

class MedicineService {

    // Fetch All Medicines
    getAllMedicines() {
        return axios.get(API_URL);
    }

    // Fetch Medicine By Id
    getMedicineById(id) {
        return axios.get(`${API_URL}/${id}`);
    }

    // Add Medicine
    addMedicine(medicine) {
        return axios.post(API_URL, medicine);
    }

    // Update Medicine
    updateMedicine(id, medicine) {
        return axios.put(`${API_URL}/${id}`, medicine);
    }

    // Delete Medicine
    deleteMedicine(id) {
        return axios.delete(`${API_URL}/${id}`);
    }

    // Filter Medicines By Category
    getMedicineByCategory(category) {
        return axios.get(`${API_URL}/filter?category=${category}`);
    }

}

export default new MedicineService();